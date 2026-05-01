import { ArrowRight, Check } from 'lucide-react'

import { Button } from '@/components/ui/button'

interface Cta4Props {
  title?: string
  description?: string
  buttonText?: string
  buttonUrl?: string
  items?: string[]
}

const defaultItems = [
  'CLI-first deploys',
  'Private execution',
  'Runtime attestation',
  'GPU and CPU TEEs',
  'Sales support when needed',
]

const Cta4 = ({
  title = 'Deploy private AI you can prove.',
  description = 'Move from recipe to private runtime with CLI-first deploys, protected secrets, and verification your users can trust.',
  buttonText = 'phala deploy',
  buttonUrl = 'https://cloud.phala.com/register',
  items = defaultItems,
}: Cta4Props) => {
  return (
    <section className="py-32">
      <div className="container mx-auto">
        <div className="flex justify-center">
          <div className="max-w-5xl">
            <div className="flex flex-col items-start justify-between gap-8 rounded-lg border bg-background px-6 py-10 md:flex-row lg:px-20 lg:py-16">
              <div className="md:w-1/2">
                <h4 className="mb-3 font-display text-2xl font-semibold md:text-3xl">
                  {title}
                </h4>
                <p className="text-muted-foreground leading-7">{description}</p>
                <Button className="mt-6" asChild>
                  <a href={buttonUrl} target="_blank">
                    {buttonText} <ArrowRight className="size-4" />
                  </a>
                </Button>
              </div>
              <div className="md:w-1/3">
                <ul className="flex flex-col space-y-2 text-sm font-medium">
                  {items.map((item) => (
                    <li className="flex items-center" key={item}>
                      <Check className="mr-4 size-4 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Cta4 }
