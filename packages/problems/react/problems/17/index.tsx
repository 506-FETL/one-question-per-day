import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import ClickOutside from './ClickOutside'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <ClickOutside />
      </ProblemAnswer>
    </Problems>
  )
}
