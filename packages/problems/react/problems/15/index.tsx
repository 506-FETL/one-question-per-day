import { ProblemAnswer, ProblemDescription, Problems } from '../../layout'
import ProxyState from './ProxyState'
import Description from './README.mdx'

export default function Problem() {
  return (
    <Problems>
      <ProblemDescription>
        <Description />
      </ProblemDescription>
      <ProblemAnswer>
        <ProxyState />
      </ProblemAnswer>
    </Problems>
  )
}
