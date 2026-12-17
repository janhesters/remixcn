// Where the local docs commands listen, and the address they print. They bind
// IPv4 loopback, which every client that resolves `localhost` reaches. A
// `localhost` bind takes only `::1` where the system resolver lists it first,
// such as in a CI container without an IPv6 interface address, while Node's
// fetch then connects only to 127.0.0.1 and is refused (#1383).
export const loopbackHost = '127.0.0.1'

/** The origin a command prints for the port it listens on. */
export function localOrigin(port: number): string {
  return `http://localhost:${port}`
}
