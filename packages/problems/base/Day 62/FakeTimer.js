export class FakeTimer {
  now() { throw new Error('待实现') }
  setTimeout(_callback, _delay = 0) { throw new Error('待实现') }
  clearTimeout(_id) { throw new Error('待实现') }
  tick(_milliseconds) { throw new Error('待实现') }
}
