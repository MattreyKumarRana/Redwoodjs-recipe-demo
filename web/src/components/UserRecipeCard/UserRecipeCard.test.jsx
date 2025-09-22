import { render } from '@redwoodjs/testing/web'

import UserRecipeCard from './UserRecipeCard'

//   Improve this test with help from the Redwood Testing Doc:
//    https://redwoodjs.com/docs/testing#testing-components

describe('UserRecipeCard', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<UserRecipeCard />)
    }).not.toThrow()
  })
})
