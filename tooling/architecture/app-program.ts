/** Reads the code of `apps/twenty/src` with the TypeScript compiler, from memory. */
import ts from 'typescript';

import { testFile, twentySource } from '../oxc/plugin/paths.ts';

const app = 'apps/twenty';

export type AppProgram = {
  /** Every node of the app's code, without its tests, in the order it is written. */
  nodes: ts.Node[];
  checker: ts.TypeChecker;
  /** The `paths` of the app's tsconfig, which reach its own files and `packages/*`. */
  aliases: string[];
  /** The packages the app's manifest declares. */
  declared: Set<string>;
};

type Manifest = Partial<
  Record<'dependencies' | 'devDependencies', Readonly<Record<string, string>>>
>;

export function appProgram(files: ReadonlyMap<string, string>): AppProgram {
  const manifest: Manifest = readJson(files, `${app}/package.json`);
  const config: { compilerOptions?: ts.CompilerOptions } = readJson(files, `${app}/tsconfig.json`);
  const paths = config.compilerOptions?.paths ?? {};
  const names = [...files.keys()].filter(appCode).map((path) => `/${path}`);
  const options: ts.CompilerOptions = {
    baseUrl: `/${app}`,
    paths,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.Preserve,
    noLib: true,
    types: []
  };
  const program = ts.createProgram(names, options, memoryHost(files));

  return {
    nodes: names.flatMap((name) => program.getSourceFile(name) ?? []).flatMap(nodesOf),
    checker: program.getTypeChecker(),
    aliases: Object.keys(paths),
    declared: new Set(Object.keys({ ...manifest.dependencies, ...manifest.devDependencies }))
  };
}

function appCode(path: string): boolean {
  return twentySource(`/${path}`) !== undefined && /\.tsx?$/.test(path) && !testFile(path);
}

/** Accepts the comments and trailing commas a tsconfig may hold. */
function readJson(files: ReadonlyMap<string, string>, path: string) {
  return ts.parseConfigFileTextToJson(path, files.get(path) ?? '{}').config;
}

function memoryHost(files: ReadonlyMap<string, string>): ts.CompilerHost {
  const read = (path: string) => files.get(path.slice(1));

  return {
    getSourceFile(path, target) {
      const text = read(path);

      return text === undefined ? undefined : ts.createSourceFile(path, text, target, true);
    },
    fileExists: (path) => read(path) !== undefined,
    readFile: read,
    writeFile: () => undefined,
    getDefaultLibFileName: () => '',
    getCurrentDirectory: () => '/',
    getCanonicalFileName: (path) => path,
    useCaseSensitiveFileNames: () => true,
    getNewLine: () => '\n'
  };
}

/** `forEachChild` leaves out comments, where JSDoc may name modules the code never loads. */
function nodesOf(node: ts.Node): ts.Node[] {
  const nodes = [node];

  ts.forEachChild(node, (child) => {
    nodes.push(...nodesOf(child));
  });

  return nodes;
}

/** Where a node starts, as `path:line`. */
export function locationOf(node: ts.Node): string {
  const source = node.getSourceFile();
  const { line } = source.getLineAndCharacterOfPosition(node.getStart());

  return `${source.fileName.slice(1)}:${line + 1}`;
}
