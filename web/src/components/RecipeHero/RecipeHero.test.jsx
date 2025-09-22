import { render } from '@redwoodjs/testing/web'

import RecipeHero from './RecipeHero'

//   Improve this test with help from the Redwood Testing Doc:
//    https://redwoodjs.com/docs/testing#testing-components

describe('RecipeHero', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<RecipeHero />)
    }).not.toThrow()
  })
})
