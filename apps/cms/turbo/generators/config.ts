import type { PlopTypes } from '@turbo/gen'

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  // Generator: Block
  plop.setGenerator('block', {
    description: 'Create a new Payload block',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Block name (PascalCase):',
      },
    ],
    actions: [
      {
        type: 'add',
        path: 'src/blocks/{{pascalCase name}}.ts',
        templateFile: 'templates/block.hbs',
      },
      {
        type: 'append',
        path: 'src/blocks/index.ts',
        template: "export { {{pascalCase name}} } from './{{pascalCase name}}'",
      },
    ],
  })

  // Generator: Collection
  plop.setGenerator('collection', {
    description: 'Create a new Payload collection',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Collection name (PascalCase):',
      },
      {
        type: 'confirm',
        name: 'hasSlug',
        message: 'Add slug field?',
        default: true,
      },
    ],
    actions: [
      {
        type: 'add',
        path: 'src/collections/{{pascalCase name}}.ts',
        templateFile: 'templates/collection.hbs',
      },
    ],
  })
}