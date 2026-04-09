import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-foreground text-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,transparent_49%,currentColor_50%,transparent_51%,transparent_100%)] bg-[length:80px_100%]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-background/20 text-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            全新上线
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-balance mb-6">
            创新与效率的
            <br />
            <span className="text-background/70">完美结合</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-background/60 max-w-2xl mx-auto mb-10 leading-relaxed text-balance">
            我们致力于为企业提供创新解决方案，助力您的业务迈向新高度。专业团队，卓越品质，值得信赖的合作伙伴。
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="gap-2 px-8">
              立即开始
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-background/20 text-background hover:bg-background/10 px-8">
              了解更多
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-background/10">
            <div>
              <div className="text-3xl md:text-4xl font-bold">500+</div>
              <div className="text-sm text-background/60 mt-1">合作客户</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">98%</div>
              <div className="text-sm text-background/60 mt-1">满意度</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold">10+</div>
              <div className="text-sm text-background/60 mt-1">年经验</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 rounded-full border-2 border-background/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-background/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
