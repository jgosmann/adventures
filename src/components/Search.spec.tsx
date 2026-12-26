import { render, screen } from "@testing-library/react"
import { http, HttpResponse } from "msw"
import React from "react"
import { server } from "../mocks/server"
import * as pagefind from "../../test/pagefind"

describe("Search", () => {
  afterEach(() => {
    window.history.replaceState(null, "", "/")
  })

  it("searches Pagefind and displays the returned previews", async () => {
    window.history.replaceState(null, "", "/search?q=climbing")
    pagefind.search.mockResolvedValue({
      results: [
        { data: async () => ({ meta: { id: "first" } }) },
        { data: async () => ({ meta: { id: "second" } }) },
      ],
    })
    server.use(
      http.get("/preview/:id", ({ params }) =>
        HttpResponse.html(`<h2>Title ${params.id}</h2>`)
      )
    )
    const { default: SearchView } = await import("./SearchView")
    render(<SearchView />)

    expect(pagefind.options).toHaveBeenCalledWith({ excerptLength: 0 })
    expect(pagefind.search).toHaveBeenCalledWith("climbing", {
      sort: { date: "desc" },
    })
    expect(await screen.findByText("Title first")).toBeInTheDocument()
    expect(await screen.findByText("Title second")).toBeInTheDocument()
  })
})
