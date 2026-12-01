import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import IsMounted from './IsMounted'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <IsMounted />
      </ProblemAnswer>
    </Problems>
  )
}
