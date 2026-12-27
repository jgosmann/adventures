import React from "react"
import type { StoryFn } from "@storybook/react"
import GradeComponent from "."
import type { GradeProps } from "."

export default {
  title: "Post/Climbing Log/Grade",
  component: GradeComponent,
}

const Template: StoryFn<typeof GradeComponent> = (args: GradeProps) => (
  <GradeComponent {...args} />
)

export const Grade = {
  render: Template,

  args: {
    system: "UIAA",
    value: "8+",
  },
}
