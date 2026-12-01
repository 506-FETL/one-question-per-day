import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import Counter from './Counter'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <Counter />
      </ProblemAnswer>
    </Problems>
  )
}
