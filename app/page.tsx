import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check } from "lucide-react"

export default function RealEstateLandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/luxury-apartment-interior.png')`,
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            その物件、本当に「お買い得」ですか？
            <br />
            仲介担当者が語らない、3つの金銭的リスク診断。
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
            私たちは、商品を売らない中立な専門家です。あなたが検討中の物件に潜む「将来の支出」と「税金の罠」を徹底的に分析し、後悔しないための客観的なデータを提供します。
          </p>

          <Button
            size="lg"
            className="bg-[#06C755] hover:bg-[#05B04A] text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771z" />
            </svg>
            LINEで無料相談を予約する
          </Button>

          <p className="text-sm text-gray-300 mt-4">（まずは友達追加から。無理な勧誘は一切ありません）</p>
        </div>
      </section>

      {/* Problem/Empathy Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">こんなお悩みや疑問、ありませんか？</h2>

          <div className="space-y-6 text-left max-w-3xl mx-auto">
            {[
              "営業担当者は良いことしか言わない。本当にこの物件に決めて後悔しないだろうか？",
              "月々の返済は問題なさそうでも、将来の「見えない支出」がとにかく怖い。",
              "ネットで調べたが、自分の場合に当てはまる正確な税金や控除の金額が分からない。",
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 p-6 bg-card rounded-lg shadow-sm">
                <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg text-card-foreground leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-6 bg-muted">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              私たちが「3つの金銭的リスク」を数値で見える化します
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              経験則や曖昧な「大丈夫」ではなく、客観的なデータに基づいてあなたの意思決定をサポートします。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "長期修繕計画書から読み解く未来のリスク分析",
                description:
                  "マンションの長期修繕計画をプロの目で分析。10年後、20年後に修繕積立金が大幅に値上がりするリスクや、一時金の発生確率を診断し、将来の本当の住居コストを明らかにします。",
              },
              {
                title: "中古マンションの住宅ローン控除、フル活用できていますか？",
                description:
                  "物件の築年数や省エネ基準、あなたの年収から、住宅ローン控除で最大いくら戻るかを正確にシミュレーション。最も有利なローンの組み方も含めてアドバイスします。",
              },
              {
                title: "購入後に変動？ 中古マンションの固定資産税リスク",
                description:
                  "「新築時の軽減措置」の終了タイミングを考慮せず、現在の税額だけで判断するのは危険です。将来の税額アップまで見据えた、本当の固定資産税コストを算出します。",
              },
            ].map((card, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-card-foreground mb-4 leading-tight">{card.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{card.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust/Authority Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16">
            なぜ私たちを選ぶべきなのか？
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "完全な中立性",
                description:
                  "不動産会社や金融機関と一切提携していません。100%あなたの利益だけを考えてアドバイスします。",
              },
              {
                title: "国家資格を持つ専門家",
                description: "経験豊富なFPが、不動産、税制、金融の高度な知識であなたの決断をサポートします。",
              },
              {
                title: "分かりやすい診断レポート",
                description: "専門的な内容をまとめた、分かりやすい「物件リスク診断レポート」をお渡しします。",
              },
            ].map((point, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="w-8 h-8 bg-primary-foreground rounded-full"></div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{point.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-card-foreground mb-6">
            さあ、主観や営業トークに惑わされない、賢い住宅購入を始めましょう。
          </h2>

          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            一生に一度かもしれない大きな決断。その最後のひと押しを、感情論ではなく「客観的な数値」に任せてみませんか？
          </p>

          <Button
            size="lg"
            className="bg-[#06C755] hover:bg-[#05B04A] text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771z" />
            </svg>
            LINEで無料相談を予約する
          </Button>

          <p className="text-sm text-muted-foreground mt-4">（まずは友達追加から。無理な勧誘は一切ありません）</p>
        </div>
      </section>
    </div>
  )
}
