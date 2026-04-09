import Link from "next/link"

const footerLinks = {
  导航: [
    { href: "/", label: "首页" },
    { href: "#features", label: "特性" },
    { href: "#about", label: "关于我们" },
    { href: "#services", label: "服务" },
  ],
  链接: [
    { href: "#", label: "LinkedIn" },
    { href: "#", label: "Twitter" },
    { href: "#", label: "微信" },
    { href: "#", label: "微博" },
  ],
  服务: [
    { href: "#", label: "战略咨询" },
    { href: "#", label: "数字化转型" },
    { href: "#", label: "创新解决方案" },
  ],
  联系: [
    { href: "mailto:contact@example.com", label: "contact@example.com" },
  ],
}

export function Footer() {
  return (
    <footer className="py-16 bg-foreground text-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Logo and Description */}
          <div className="col-span-2">
            <Link href="/" className="text-xl font-bold tracking-tight">
              品牌名称
            </Link>
            <p className="mt-4 text-background/60 text-sm leading-relaxed max-w-xs">
              我们致力于为企业提供创新解决方案，助力您的业务迈向新高度。
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-medium text-sm mb-4 text-background/40">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-background/70 hover:text-background transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/40">
            © {new Date().getFullYear()} 品牌名称. 保留所有权利.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-background/40 hover:text-background/70 transition-colors">
              隐私政策
            </Link>
            <Link href="#" className="text-sm text-background/40 hover:text-background/70 transition-colors">
              服务条款
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
