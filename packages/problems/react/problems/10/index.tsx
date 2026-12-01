import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Debounce from './Debounce'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <Debounce />
      </ProblemAnswer>
    </Problems>
  )
}
