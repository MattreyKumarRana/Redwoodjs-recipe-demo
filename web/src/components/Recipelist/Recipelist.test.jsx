import { render } from '@redwoodjs/testing/web'

import Recipelist from './Recipelist'

//   Improve this test with help from the Redwood Testing Doc:
//    https://redwoodjs.com/docs/testing#testing-components

describe('Recipelist', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<Recipelist />)
    }).not.toThrow()
  })
})
