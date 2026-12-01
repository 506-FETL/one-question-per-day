import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import EffectOnce from './EffectOnce'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <EffectOnce />
      </ProblemAnswer>
    </Problems>
  )
}
