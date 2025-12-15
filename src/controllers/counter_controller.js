import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static values = { count: { type: Number, default: 0 } }

  connect() {
    this.render()
  }

  increment() {
    this.countValue++
    this.render()
  }

  render() {
    this.element.innerHTML = `count is ${this.countValue}`
  }
}
