import { render } from '@redwoodjs/testing/web'

import SingleRecipePage from './SingleRecipePage'

//   Improve this test with help from the Redwood Testing Doc:
//   https://redwoodjs.com/docs/testing#testing-pages-layouts

describe('SingleRecipePage', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<SingleRecipePage />)
    }).not.toThrow()
  })
})
