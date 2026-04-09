import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight } from "lucide-react"

const services = [
  {
    title: "战略咨询",
    description: "为企业提供全面的战略规划和咨询服务，助力业务发展。",
    image: "bg-gradient-to-br from-neutral-800 to-neutral-900",
  },
  {
    title: "数字化转型",
    description: "帮助企业实现数字化转型，提升运营效率和竞争力。",
    image: "bg-gradient-to-br from-neutral-700 to-neutral-800",
  },
  {
    title: "创新解决方案",
    description: "定制化的创新解决方案，满足您独特的业务需求。",
    image: "bg-gradient-to-br from-neutral-600 to-neutral-700",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-medium text-muted-foreground mb-3">我们的服务</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-balance">
            全方位的专业服务
            <br />
            助力未来发展
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="group overflow-hidden border-0 bg-transparent">
              <CardContent className="p-0">
                {/* Image */}
                <div className={`aspect-[4/5] rounded-lg ${service.image} mb-4 relative overflow-hidden`}>
                  <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="h-5 w-5 text-white" />
                  </button>
                </div>
                {/* Content */}
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
