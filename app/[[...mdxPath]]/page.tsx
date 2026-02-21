import { generateStaticParamsFor, importPage } from 'nextra/pages'
import { notFound } from 'next/navigation'
import { useMDXComponents } from '../../mdx-components'

export const generateStaticParams = generateStaticParamsFor('mdxPath')

export default async function Page(props: { params: Promise<{ mdxPath?: string[] }> }) {
  const params = await props.params
  const route = params.mdxPath ?? []
  const result = await importPage(route)

  if (!result) {
    notFound()
  }

  const { default: MdxPage, toc, metadata } = result
  const Wrapper = useMDXComponents({}).wrapper

  if (!Wrapper) {
    return <MdxPage params={params} />
  }

  return (
    <Wrapper toc={toc} metadata={metadata}>
      <MdxPage params={params} />
    </Wrapper>
  )
}
