/**
 * Yup schema factories. A separate entry point (`@vacano/ui/validation`), so `yup` stays an
 * optional peer dependency: apps that never import it do not need yup installed.
 */
export * as validation from './lib/validation'
