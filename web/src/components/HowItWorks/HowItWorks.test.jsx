import { render } from '@redwoodjs/testing/web'

import HowItWorks from './HowItWorks'

//   Improve this test with help from the Redwood Testing Doc:
//    https://redwoodjs.com/docs/testing#testing-components

describe('HowItWorks', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<HowItWorks />)
    }).not.toThrow()
  })
})
