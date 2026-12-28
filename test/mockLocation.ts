export const mockLocation = (url: string): Location =>
  Object.assign(new URL(url), {
    ancestorOrigins: {
      length: 0,
      contains: vi.fn(),
      item: vi.fn(),
      [Symbol.iterator]: vi.fn(),
    },
    assign: vi.fn(),
    reload: vi.fn(),
    replace: vi.fn(),
  })
