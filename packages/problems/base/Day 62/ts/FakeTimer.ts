export class FakeTimer {
  now(): number { throw new Error('待实现') }
  setTimeout(_callback: () => void, _delay = 0): number { throw new Error('待实现') }
  clearTimeout(_id: number): void { throw new Error('待实现') }
  tick(_milliseconds: number): void { throw new Error('待实现') }
}
