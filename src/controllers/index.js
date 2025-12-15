import { application } from "../application"

const controllers = import.meta.glob('./**/*_controller.js', { eager: true })

for (const path in controllers) {
  const module = controllers[path]
  const controllerConstructor = module.default
  const controllerName = path
    .replace(/^\.\//, "")           // Remove leading ./
    .replace(/_controller\.js$/, "") // Remove _controller.js suffix
    .replace(/\//g, "--")           // Replace / with -- (namespace)
    .replace(/_/g, "-")             // Replace _ with -

  application.register(controllerName, controllerConstructor)
}
