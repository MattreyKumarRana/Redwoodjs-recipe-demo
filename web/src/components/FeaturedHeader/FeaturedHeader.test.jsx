import { render } from '@redwoodjs/testing/web'

import FeaturedHeader from './FeaturedHeader'

//   Improve this test with help from the Redwood Testing Doc:
//    https://redwoodjs.com/docs/testing#testing-components

describe('FeaturedHeader', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<FeaturedHeader />)
    }).not.toThrow()
  })
})
