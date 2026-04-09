import { Button } from "@/components/ui/button"

export function About() {
  return (
    <section id="about" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="aspect-[4/5] bg-foreground rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-foreground to-foreground/80" />
              </div>
              <div className="aspect-square bg-muted rounded-lg" />
            </div>
            <div className="space-y-4 pt-8">
              <div className="aspect-square bg-muted rounded-lg" />
              <div className="aspect-[4/5] bg-foreground rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-tr from-foreground to-foreground/80" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <p className="text-sm font-medium text-muted-foreground mb-3">关于我们</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-balance">
              创新、耐久、高效的
              <br />
              完美融合
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              我们是一家致力于创新的企业，专注于为客户提供卓越的解决方案。自成立以来，我们始终坚持以客户为中心，不断突破自我，追求卓越。
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              我们的团队由行业专家组成，拥有丰富的经验和专业知识。我们相信，通过创新和协作，我们能够帮助客户实现他们的目标，创造更美好的未来。
            </p>
            <Button className="gap-2">
              了解我们的故事
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
