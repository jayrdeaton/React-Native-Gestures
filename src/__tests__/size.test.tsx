import { useSettledLayout } from '@rific/core'
import { render } from '@testing-library/react'

import { PinchZoomView } from '../PinchZoomView'
import { SwipeToDismiss } from '../SwipeToDismiss'

jest.mock('@rific/core', () => {
  const core = jest.requireActual<typeof import('@rific/core')>('@rific/core')
  return { ...core, useSettledLayout: jest.fn(core.useSettledLayout) }
})

// @rific/core measures a view the web never sent a first layout, and by default sends the window a resize event with it, for a Skia canvas.
// Neither of these holds one, and the event would have everything else on the page lay itself out again.
it.each([
  ['SwipeToDismiss', SwipeToDismiss],
  ['PinchZoomView', PinchZoomView]
])('%s takes its size from @rific/core, with no resize event', (_name, Component) => {
  jest.mocked(useSettledLayout).mockClear()
  render(<Component />)
  expect(useSettledLayout).toHaveBeenCalledWith({ resizeEvent: false })
})
