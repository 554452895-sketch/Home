import { Card, CardContent } from "@/components/ui/card"
import { Zap, Shield, TrendingUp, Users } from "lucide-react"

const features = [
  {
    icon: Zap,
    number: "01",
    title: "高效执行",
    description: "采用先进技术和优化流程，确保项目高效推进，节省时间和资源。",
  },
  {
    icon: Shield,
    number: "02",
    title: "安全可靠",
    description: "严格的安全标准和完善的保障体系，为您的业务保驾护航。",
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "持续增长",
    description: "数据驱动的决策支持，帮助您发现机遇，实现持续业务增长。",
  },
  {
    icon: Users,
    number: "04",
    title: "专业团队",
    description: "经验丰富的专家团队，提供全方位的专业支持和定制化服务。",
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-medium text-muted-foreground mb-3">核心优势</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-balance">
            我们的核心价值
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            我们专注于为客户创造价值，通过创新的方法和专业的服务，助力您的业务成功。
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <Card key={feature.number} className="group border border-border hover:border-foreground/20 transition-colors">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <span className="text-4xl font-bold text-muted-foreground/30">{feature.number}</span>
                  </div>
                  <div className="flex-1">
                    <div className="w-12 h-12 rounded-lg bg-foreground text-background flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
