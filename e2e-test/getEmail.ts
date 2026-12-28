import Imap from "imap"

export default async (email: string): Promise<string | undefined> => {
  const imap = new Imap({
    user: email,
    password: "password",
    host: "127.0.0.1",
    port: 3143,
  })

  try {
    await new Promise<void>((resolve, reject) => {
      imap.once("ready", resolve)
      imap.once("error", reject)
      imap.connect()
    })

    const total = await new Promise<number>((resolve, reject) => {
      imap.openBox("INBOX", true, (err, box) => {
        if (err) reject(err)
        else resolve(box.messages.total)
      })
    })
    if (total === 0) return undefined

    return await new Promise<string>((resolve, reject) => {
      const fetch = imap.seq.fetch(String(total), { bodies: "" })
      fetch.once("error", reject)
      fetch.once("message", msg => {
        msg.once("body", stream => {
          let content = ""
          stream.on("data", (chunk: Buffer) => {
            content += chunk.toString("utf-8")
          })
          stream.once("error", reject)
          stream.once("end", () => resolve(content))
        })
      })
    })
  } finally {
    imap.end()
  }
}
