import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-balance">
            准备好开始了吗？
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            联系我们，让我们一起探讨如何为您的业务创造更多价值。我们期待与您的合作！
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="px-8">
              联系我们
            </Button>
            <Button size="lg" variant="outline" className="px-8">
              预约演示
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
