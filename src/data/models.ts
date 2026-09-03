import type { Model } from "./types";

const ANTHROPIC_SRC = {
  url: "https://platform.claude.com/docs/en/about-claude/models/overview",
  verifiedAt: "2026-09-03",
};
const ANTHROPIC_FABLE_51_SRC = {
  url: "https://platform.claude.com/docs/en/models/fable-5-1/overview",
  verifiedAt: "2026-09-03",
};
const OPENAI_MODEL_SRC = (model: string) => ({
  url: `https://developers.openai.com/api/docs/models/${model}`,
  verifiedAt: "2026-09-03",
});
const GOOGLE_SRC = {
  url: "https://ai.google.dev/gemini-api/docs/pricing",
  verifiedAt: "2026-09-03",
};
const GOOGLE_38_SRC = {
  url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber",
  verifiedAt: "2026-09-03",
};
const XAI_SRC = {
  url: "https://docs.x.ai/docs/pricing",
  verifiedAt: "2026-09-03",
};
const XAI_46_SRC = {
  url: "https://docs.x.ai/developers/models/grok-4.6",
  verifiedAt: "2026-09-03",
};
const DEEPSEEK_SRC = {
  url: "https://api-docs.deepseek.com/quick_start/pricing",
  verifiedAt: "2026-09-03",
};
const MISTRAL_LARGE_SRC = {
  url: "https://docs.mistral.ai/models/model-cards/mistral-large-3-25-12",
  verifiedAt: "2026-09-03",
};
const MISTRAL_SMALL_SRC = {
  url: "https://docs.mistral.ai/models/model-cards/mistral-small-4-0-26-03",
  verifiedAt: "2026-09-03",
};
const ALIBABA_SRC = {
  url: "https://www.alibabacloud.com/help/en/model-studio/model-pricing",
  verifiedAt: "2026-09-03",
};
const QWEN_38_MAX_SRC = {
  url: "https://www.alibabacloud.com/help/en/model-studio/qwen3-8-max",
  verifiedAt: "2026-09-03",
};
const QWEN_38_FLASH_SRC = {
  url: "https://www.alibabacloud.com/help/en/model-studio/qwen3-8-flash",
  verifiedAt: "2026-09-03",
};
const ZAI_PRICING_SRC = {
  url: "https://docs.z.ai/guides/overview/pricing",
  verifiedAt: "2026-09-03",
};
const NVIDIA_NEMOTRON_35_SRC = {
  url: "https://build.nvidia.com/nvidia/nemotron-3.5-lightning-30b-a3b/modelcard",
  verifiedAt: "2026-09-03",
};
const META_SRC = {
  url: "https://raw.githubusercontent.com/meta-llama/llama-models/main/models/llama4/MODEL_CARD.md",
  verifiedAt: "2026-09-03",
};

/**
 * Nova künyeleri sağlayıcının kendi belgelerinden; fiyatlar AWS'nin makine
 * okunur fiyat listesinden alındı (README "Veri bakımı" bölümüne bakın).
 * Bedrock fiyat sayfası tarayıcıda JavaScript ile çizildiği için okunamıyor.
 */
const AWS_NOVA2_SRC = {
  url: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-2-lite.html",
  verifiedAt: "2026-09-03",
};
const AWS_NOVA1_SRC = {
  url: "https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html",
  verifiedAt: "2026-07-26",
};

const PHI_VISION_SRC = {
  url: "https://huggingface.co/microsoft/Phi-4-reasoning-vision-15B/raw/main/README.md",
  verifiedAt: "2026-09-03",
};
const PHI_SRC = {
  url: "https://huggingface.co/microsoft/phi-4/raw/main/README.md",
  verifiedAt: "2026-09-03",
};

const KUMRU_SRC = {
  url: "https://huggingface.co/vngrs-ai/Kumru-2B/raw/main/README.md",
  verifiedAt: "2026-09-03",
};

export const models: Model[] = [
  // ---------------------------------------------------------------- Anthropic
  {
    slug: "claude-fable-5-1",
    name: "Claude Fable 5.1",
    providerId: "anthropic",
    apiId: "claude-fable-5-1",
    license: "kapali",
    contextWindow: 1_000_000,
    maxOutput: 128_000,
    pricing: { input: 10, output: 50, cachedInput: 0.25 },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Anthropic'in en yüksek yetenek katmanı; zorlu akıl yürütme ve uzun soluklu ajan işleri için.",
    description:
      "Claude Fable 5.1, Fable 5'in aynı girdi ve çıktı fiyatını koruyan güncel halefidir. Uzun süre çalışan kod ajanları, çok adımlı araştırma ve belge, tablo ile sunum üretiminde güçlendirilmiştir. Akıl yürütme her zaman açıktır; daha sıradan işlerde Anthropic önce Opus 5'i denemeyi önerir. Önbellekten okuma fiyatı Fable 5'e göre dörtte bire düşürülmüştür.",
    strengths: [
      "Uzun soluklu, çok adımlı ajan görevleri için Anthropic'in en güçlü modeli",
      "1 milyon token bağlam ve 128 bin token çıktı sınırı",
      "Önbellekten okumada çok düşük 0,25 $/1M token fiyatı",
    ],
    weaknesses: [
      "10 $ / 50 $ fiyatıyla rutin işler için pahalı",
      "Akıl yürütme kapatılamaz; basit görevlerde gecikme ve token tüketimi artabilir",
      "Anthropic, çoğu iş yükünde önce daha ucuz Opus 5'i öneriyor",
    ],
    useCases: [
      "Uzun süre çalışan otonom kod ve dönüşüm ajanları",
      "Çok kaynaklı araştırma ve karmaşık profesyonel analiz",
      "Büyük belge, tablo ve sunum üretim akışları",
    ],
    docsUrl: "https://platform.claude.com/docs/en/models/fable-5-1/overview",
    source: ANTHROPIC_FABLE_51_SRC,
  },
  {
    slug: "claude-fable-5",
    name: "Claude Fable 5",
    providerId: "anthropic",
    apiId: "claude-fable-5",
    license: "kapali",
    contextWindow: 1_000_000,
    maxOutput: 128_000,
    pricing: { input: 10, output: 50 },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Anthropic'in en yetenekli modeli; saatler süren otonom görevler ve en zor akıl yürütme problemleri için.",
    description:
      "Claude Fable 5, Anthropic'in genel kullanıma sunduğu en güçlü modeldir. Akıl yürütme her istekte otomatik olarak açıktır ve kapatılamaz; derinliği `effort` parametresiyle ayarlarsınız. Tek bir isteğin dakikalarca sürmesi normaldir — bu yüzden akış (streaming) ve uzun zaman aşımı süreleri planlamanız gerekir. Kurumsal düzeyde 30 günlük veri saklama şartı vardır, sıfır veri saklama politikasıyla kullanılamaz.",
    strengths: [
      "Uzun soluklu, çok adımlı otonom görevlerde sektörün en iyisi",
      "Karmaşık kod tabanlarında ilk denemede çalışan çözümler üretir",
      "Alt ajanlarla paralel çalışmayı güvenilir biçimde yönetir",
    ],
    weaknesses: [
      "Opus katmanının iki katı fiyat — rutin işler için aşırı pahalı",
      "Yanıt süreleri dakikalarla ölçülür, etkileşimli sohbete uygun değil",
      "Güvenlik sınıflandırıcıları siber ve biyoloji konularında isteği reddedebilir",
    ],
    useCases: [
      "Gecelik çalışan otonom kod taşıma ve refaktör görevleri",
      "Çok kaynaklı derin araştırma ve sentez",
      "Uçtan uca kurumsal analiz ve rapor üretimi",
    ],
    docsUrl: "https://platform.claude.com/docs/en/about-claude/models/overview",
    source: ANTHROPIC_SRC,
  },
  {
    slug: "claude-opus-5",
    name: "Claude Opus 5",
    providerId: "anthropic",
    apiId: "claude-opus-5",
    license: "kapali",
    contextWindow: 1_000_000,
    maxOutput: 128_000,
    pricing: { input: 5, output: 25 },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Karmaşık ajan tabanlı kod yazımı ve kurumsal işler için Anthropic'in amiral gemisi.",
    description:
      "Claude Opus 5, Opus 4.8'in yerini alan ve aynı fiyatı koruyan bir yükseltmedir. Akıl yürütme varsayılan olarak açıktır. Çok dosyalı özellik geliştirme, büyük refaktörler ve kod incelemesi gibi zor görevlerde belirgin biçimde öne çıkar; basit tek adımlı düzenlemelerde fark daha küçüktür. Düşük ve orta `effort` seviyelerinde bile beklenenden güçlü sonuç verdiği için maliyet ayarı yapmaya çok müsaittir.",
    strengths: [
      "Zor kod görevlerinde yüksek isabet, yarım bırakılmış çözüm üretmez",
      "Hata bulmada hem yüksek kesinlik hem yüksek kapsam",
      "Düşük `effort` seviyelerinde bile güçlü — maliyet ayarlanabilir",
    ],
    weaknesses: [
      "Varsayılan olarak uzun yanıtlar üretir, kısaltmak için açık yönlendirme gerekir",
      "İstenmeyen kapsam genişletmesi yapabilir",
      "Alt ajanlara gereğinden sık iş devreder, maliyeti artırabilir",
    ],
    useCases: [
      "Ajan tabanlı kod asistanları ve otomatik kod incelemesi",
      "Çok sayfalı belge ve tablo üretimi",
      "Uzun bağlamlı kurumsal soru-cevap sistemleri",
    ],
    docsUrl: "https://platform.claude.com/docs/en/about-claude/models/overview",
    source: ANTHROPIC_SRC,
  },
  {
    slug: "claude-opus-4-8",
    name: "Claude Opus 4.8",
    providerId: "anthropic",
    apiId: "claude-opus-4-8",
    license: "kapali",
    contextWindow: 1_000_000,
    maxOutput: 128_000,
    pricing: { input: 5, output: 25 },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Opus 4 serisinin olgunlaşmış son sürümü; sıcak ve açık yazım üslubuyla bilinir.",
    description:
      "Claude Opus 4.8, Opus 5 öncesinin en yetenekli modelidir ve hâlâ aktif olarak sunulmaktadır. Uzun soluklu ajan işlerinde ve hafıza kullanımında güçlüdür. Yazım üslubu Opus 4.7'ye göre belirgin biçimde daha sıcak ve daha az çekingendir. Opus 5'e geçmek istemeyen üretim sistemleri için istikrarlı bir seçenektir.",
    strengths: [
      "Opus 5 ile aynı fiyata istikrarlı, iyi test edilmiş davranış",
      "Açık ve akıcı uzun metin üretimi",
      "Hata ayıklama ve kod incelemesinde güçlü",
    ],
    weaknesses: [
      "Arama, alt ajan ve hafıza gibi araçlara kendiliğinden az başvurur",
      "Küçük kararlarda gereğinden sık onay ister",
      "Opus 5'e göre akıl yürütme tavanı daha düşük",
    ],
    useCases: [
      "Üretimde çalışan ve değişiklik istemeyen ajan sistemleri",
      "Uzun form içerik ve teknik dokümantasyon",
      "Kod incelemesi ve hata ayıklama",
    ],
    docsUrl: "https://platform.claude.com/docs/en/about-claude/models/overview",
    source: ANTHROPIC_SRC,
  },
  {
    slug: "claude-sonnet-5",
    name: "Claude Sonnet 5",
    providerId: "anthropic",
    apiId: "claude-sonnet-5",
    license: "kapali",
    contextWindow: 1_000_000,
    maxOutput: 128_000,
    pricing: { input: 2, output: 10 },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Hız ve zekâ dengesinin en iyi noktası; birçok işte Opus kalitesine Sonnet fiyatına ulaşır.",
    description:
      "Claude Sonnet 5, kod yazımı ve ajan görevlerinde önceki nesle göre büyük bir sıçrama yapar ve pek çok görevde eskiden yalnızca Opus katmanında görülen kaliteye ulaşır. Akıl yürütme varsayılan olarak açıktır. Yeni token'layıcı nedeniyle aynı metin Sonnet 4.6'ya göre yaklaşık %30 daha fazla token'a karşılık gelir — bütçe hesaplarınızı yeniden ölçmeniz gerekir.",
    strengths: [
      "Fiyatına göre olağanüstü kod ve ajan performansı",
      "1 milyon token bağlam ve yüksek çözünürlüklü görsel desteği",
      "En zor işler için `xhigh` çaba seviyesi mevcut",
    ],
    weaknesses: [
      "Yeni token'layıcı aynı metni ~%30 daha fazla token sayar",
      "Talimatları çok harfi yorumlar, kapsamı açıkça belirtmek gerekir",
      "Akıl yürütme kapalıyken araçlara başvurma isteği düşer",
    ],
    useCases: [
      "Günlük kod asistanları ve CI entegrasyonları",
      "Yüksek hacimli sohbet ve destek uygulamaları",
      "Belge özetleme ve yapılandırılmış veri çıkarımı",
    ],
    docsUrl: "https://platform.claude.com/docs/en/about-claude/models/overview",
    source: ANTHROPIC_SRC,
  },
  {
    slug: "claude-sonnet-4-6",
    name: "Claude Sonnet 4.6",
    providerId: "anthropic",
    apiId: "claude-sonnet-4-6",
    license: "kapali",
    contextWindow: 1_000_000,
    maxOutput: 128_000,
    pricing: { input: 3, output: 15 },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Önceki nesil Sonnet; token davranışı öngörülebilir olduğu için mevcut sistemlerde tercih edilir.",
    description:
      "Claude Sonnet 4.6, Sonnet 5 öncesinin dengeli modelidir. Sonnet 5'in yeni token'layıcısına geçmek istemeyen, maliyet ve bağlam bütçesi hassas ayarlanmış üretim sistemleri için makul bir seçenektir. Uyarlanabilir akıl yürütmeyi destekler ancak açıkça etkinleştirilmesi gerekir.",
    strengths: [
      "Öngörülebilir token sayımı ve maliyet profili",
      "1 milyon token bağlam penceresi",
      "Geniş platform desteği (Bedrock, Vertex, Foundry)",
    ],
    weaknesses: [
      "Sonnet 5'e göre kod ve ajan işlerinde belirgin geride",
      "`xhigh` çaba seviyesi yok",
      "Akıl yürütmeyi açıkça etkinleştirmek gerekir",
    ],
    useCases: [
      "Mevcut üretim hatlarının bakımı",
      "Maliyet tahmini kritik olan toplu işler",
      "Orta zorlukta metin işleme görevleri",
    ],
    docsUrl: "https://platform.claude.com/docs/en/about-claude/models/overview",
    source: ANTHROPIC_SRC,
  },
  {
    slug: "claude-haiku-4-5",
    name: "Claude Haiku 4.5",
    providerId: "anthropic",
    apiId: "claude-haiku-4-5",
    license: "kapali",
    contextWindow: 200_000,
    maxOutput: 64_000,
    pricing: { input: 1, output: 5 },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Anthropic'in en hızlı ve en ucuz modeli; basit, yüksek hacimli görevler için.",
    description:
      "Claude Haiku 4.5, sınıflandırma, etiketleme, kısa özetleme ve basit araç çağrıları gibi gecikmeye duyarlı işler için tasarlanmıştır. 200 bin token bağlam penceresi ile Claude ailesinin en darı, ancak fiyatı en düşük üyesidir. Kendi hız limiti havuzuna sahiptir.",
    strengths: [
      "Claude ailesinin en düşük gecikmesi ve en düşük maliyeti",
      "Yüksek hacimli sınıflandırma ve etiketleme için ideal",
      "Görsel girdi desteği bu fiyat seviyesinde nadir",
    ],
    weaknesses: [
      "200 bin token bağlam — ailenin en darı",
      "Karmaşık akıl yürütme ve çok adımlı ajan işleri için yetersiz",
      "Uyarlanabilir akıl yürütme desteklemez",
    ],
    useCases: [
      "Müşteri mesajlarını kategorilere ayırma",
      "Gerçek zamanlı içerik denetimi",
      "Büyük veri kümelerinde toplu etiketleme",
    ],
    docsUrl: "https://platform.claude.com/docs/en/about-claude/models/overview",
    source: ANTHROPIC_SRC,
  },

  // ------------------------------------------------------------------- OpenAI
  {
    slug: "gpt-5-6-sol",
    name: "GPT-5.6 Sol",
    providerId: "openai",
    apiId: "gpt-5.6-sol",
    license: "kapali",
    contextWindow: 1_050_000,
    maxOutput: 128_000,
    pricing: {
      input: 4,
      output: 20,
      cachedInput: 0.4,
      tiers: [{ over: 272_000, input: 8, output: 30, cachedInput: 0.8 }],
      note: "Geçici tanıtım fiyatı; OpenAI en az 21 Kasım 2026'ya kadar geçerli olacağını belirtiyor",
    },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "OpenAI'ın Temmuz 2026'da genel kullanıma açılan amiral gemisi; en zor görevler için.",
    description:
      "GPT-5.6 Sol, GPT-5.6 ailesinin en güçlü üyesidir ve 9 Temmuz 2026'da genel kullanıma sunulmuştur. Üç katmanın tamamı (Sol, Terra, Luna) 1,05 milyon token bağlam ve 128 bin token çıktı sınırıyla gelir. Önbellekten okunan girdi standart fiyatın %10'una düşer; 272 bin token'ı aşan istemlerde isteğin tamamı daha yüksek tarifeden ücretlendirilir.",
    strengths: [
      "En geniş araç, kütüphane ve topluluk ekosistemi",
      "Otomatik istem önbelleklemesi ile %90 girdi tasarrufu",
      "1,05 milyon token bağlam penceresi",
    ],
    weaknesses: [
      "Tanıtım fiyatında bile çıktı maliyeti 20 $/1M ile yüksek",
      "272 bin token üstü istekler 2 kat girdi, 1,5 kat çıktı ücretlendirilir",
      "Aynı fiyat kademesindeki Terra çoğu iş için yeterli",
    ],
    useCases: [
      "Karmaşık çok adımlı akıl yürütme",
      "Kurumsal ajan sistemleri",
      "Yüksek kaliteli içerik ve analiz üretimi",
    ],
    docsUrl: "https://developers.openai.com/api/docs/models/gpt-5.6-sol",
    source: OPENAI_MODEL_SRC("gpt-5.6-sol"),
  },
  {
    slug: "gpt-5-6-terra",
    name: "GPT-5.6 Terra",
    providerId: "openai",
    apiId: "gpt-5.6-terra",
    license: "kapali",
    contextWindow: 1_050_000,
    maxOutput: 128_000,
    pricing: {
      input: 2,
      output: 12,
      cachedInput: 0.2,
      tiers: [{ over: 272_000, input: 4, output: 18, cachedInput: 0.4 }],
    },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "GPT-5.6 ailesinin orta katmanı; çoğu üretim yükü için önerilen denge noktası.",
    description:
      "GPT-5.6 Terra, Sol'un yarı fiyatına 1,05 milyon token bağlam ve aynı özellik setini sunar. OpenAI ekosisteminde üretim iş yükleri için varsayılan tercih olarak konumlanır. Önbelleklenmiş girdi 0,20 $/1M seviyesine iner.",
    strengths: [
      "Fiyat/performans dengesi ailenin en iyisi",
      "Sol ile aynı 1,05 milyon token bağlam",
      "Ucuz önbellek okuma fiyatı uzun sistem istemleri için ideal",
    ],
    weaknesses: [
      "En zor akıl yürütme görevlerinde Sol'un gerisinde",
      "Çıktı fiyatı Gemini ve DeepSeek muadillerinden yüksek",
      "Uzun bağlam ek ücreti burada da geçerli",
    ],
    useCases: [
      "Üretimdeki sohbet ve asistan uygulamaları",
      "Kod üretimi ve inceleme",
      "Belge işleme hatları",
    ],
    docsUrl: "https://developers.openai.com/api/docs/models/gpt-5.6-terra",
    source: OPENAI_MODEL_SRC("gpt-5.6-terra"),
  },
  {
    slug: "gpt-5-6-luna",
    name: "GPT-5.6 Luna",
    providerId: "openai",
    apiId: "gpt-5.6-luna",
    license: "kapali",
    contextWindow: 1_050_000,
    maxOutput: 128_000,
    pricing: {
      input: 0.2,
      output: 1.2,
      cachedInput: 0.02,
      tiers: [{ over: 272_000, input: 0.4, output: 1.8, cachedInput: 0.04 }],
    },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "GPT-5.6 ailesinin ekonomik katmanı; 1,05 milyon token bağlamı 0,20 $ girdi fiyatıyla sunar.",
    description:
      "GPT-5.6 Luna, ailenin en uygun fiyatlı üyesidir ancak bağlam penceresinden ödün vermez — Sol ve Terra ile aynı 1,05 milyon token'ı sunar. Yüksek hacimli, orta zorluktaki görevler için OpenAI'ın önerdiği ekonomik seçenektir.",
    strengths: [
      "1,05 milyon token bağlamı çok düşük maliyetle sunar",
      "Önbellek okuma 0,02 $/1M — RAG hatları için çok ucuz",
      "Toplu işlemle birlikte maliyet yarıya iner",
    ],
    weaknesses: [
      "Derin akıl yürütme gerektiren işlerde zayıf",
      "Sol ve Terra'ya göre kod kalitesi düşük",
      "Karmaşık ajan döngülerinde yönlendirme gerektirir",
    ],
    useCases: [
      "Yüksek hacimli özetleme ve sınıflandırma",
      "RAG tabanlı soru-cevap",
      "Ekonomik sohbet arayüzleri",
    ],
    docsUrl: "https://developers.openai.com/api/docs/models/gpt-5.6-luna",
    source: OPENAI_MODEL_SRC("gpt-5.6-luna"),
  },
  {
    slug: "gpt-5-5",
    name: "GPT-5.5",
    providerId: "openai",
    apiId: "gpt-5.5",
    license: "kapali",
    contextWindow: 1_050_000,
    maxOutput: 128_000,
    pricing: {
      input: 5,
      output: 30,
      cachedInput: 0.5,
      tiers: [{ over: 272_000, input: 10, output: 45, cachedInput: 1 }],
    },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Nisan 2026'da çıkan önceki amiral gemi; GPT-5.6 Sol ile aynı fiyat kademesinde.",
    description:
      "GPT-5.5, Nisan 2026'da yayımlanan genel amaçlı amiral gemisidir. GPT-5.6 Sol ile aynı fiyatlandırmaya sahiptir ve hâlâ aktif olarak sunulmaktadır. Davranışı iyi bilinen ve üzerine istem ayarı yapılmış sistemler için sürüm sabitleme seçeneği olarak değerlidir.",
    strengths: [
      "Olgun ve iyi belgelenmiş davranış",
      "1 milyon token bağlam penceresi",
      "Geniş üçüncü parti araç desteği",
    ],
    weaknesses: [
      "GPT-5.6 Sol aynı fiyata daha güncel",
      "Yüksek çıktı fiyatı",
      "Yeni özellikler öncelikle 5.6 ailesine geliyor",
    ],
    useCases: [
      "Sürüm sabitlemesi gereken üretim sistemleri",
      "Mevcut istem kütüphanelerinin korunması",
      "Genel amaçlı içerik ve analiz",
    ],
    docsUrl: "https://developers.openai.com/api/docs/models/gpt-5.5",
    source: OPENAI_MODEL_SRC("gpt-5.5"),
  },
  {
    slug: "gpt-5-4",
    name: "GPT-5.4",
    providerId: "openai",
    apiId: "gpt-5.4",
    license: "kapali",
    contextWindow: 1_050_000,
    maxOutput: 128_000,
    pricing: {
      input: 2.5,
      output: 15,
      cachedInput: 0.25,
      tiers: [{ over: 272_000, input: 5, output: 22.5, cachedInput: 0.5 }],
    },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Uzun süredir üretimde kullanılan iş beygiri; geniş uyumluluk ve öngörülebilir maliyet.",
    description:
      "GPT-5.4, OpenAI ekosisteminde en yaygın kullanılan üretim modellerinden biridir. GPT-5.6 Terra ile aynı fiyat kademesindedir ve pek çok kütüphane, ajan çerçevesi ve şablon varsayılan olarak bu modeli hedefler.",
    strengths: [
      "En geniş kütüphane ve şablon uyumluluğu",
      "Öngörülebilir maliyet ve davranış",
      "1 milyon token bağlam",
    ],
    weaknesses: [
      "GPT-5.6 Terra aynı fiyata daha güncel",
      "Akıl yürütme derinliği yeni nesle göre sınırlı",
      "Yeni özellik desteği yavaş geliyor",
    ],
    useCases: [
      "Mevcut ajan çerçeveleriyle entegrasyon",
      "Genel amaçlı üretim iş yükleri",
      "Kod ve metin üretimi",
    ],
    docsUrl: "https://developers.openai.com/api/docs/models/gpt-5.4",
    source: OPENAI_MODEL_SRC("gpt-5.4"),
  },
  {
    slug: "gpt-5-4-mini",
    name: "GPT-5.4 mini",
    providerId: "openai",
    apiId: "gpt-5.4-mini",
    license: "kapali",
    contextWindow: 400_000,
    maxOutput: 128_000,
    pricing: { input: 0.75, output: 4.5, cachedInput: 0.075 },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Orta hacimli işler için ekonomik seçenek; 400 bin token bağlam sunar.",
    description:
      "GPT-5.4 mini, tam boy modellerin onda birine yakın bir maliyetle çalışır ve 400 bin token bağlam penceresi sunar. Basit araç çağrıları, özetleme ve sınıflandırma gibi görevlerde fiyat/performans açısından güçlüdür.",
    strengths: [
      "Düşük maliyet, makul kalite",
      "400 bin token bağlam bu fiyata iyi",
      "Görsel girdi desteği",
    ],
    weaknesses: [
      "Karmaşık akıl yürütmede zayıf",
      "GPT-5.6 Luna daha geniş bağlam sunuyor",
      "Uzun kod üretiminde tutarlılık düşer",
    ],
    useCases: [
      "Özetleme ve yeniden yazma",
      "Basit araç çağıran asistanlar",
      "Orta hacimli veri işleme",
    ],
    docsUrl: "https://developers.openai.com/api/docs/models/gpt-5.4-mini",
    source: OPENAI_MODEL_SRC("gpt-5.4-mini"),
  },
  {
    slug: "gpt-5-4-nano",
    name: "GPT-5.4 nano",
    providerId: "openai",
    apiId: "gpt-5.4-nano",
    license: "kapali",
    contextWindow: 400_000,
    maxOutput: 128_000,
    pricing: { input: 0.2, output: 1.25, cachedInput: 0.02 },
    inputModalities: ["metin"],
    outputModalities: ["metin"],
    capabilities: ["arac-kullanimi", "onbellekleme", "toplu-islem"],
    summary:
      "OpenAI'ın en ucuz modeli; sınıflandırma ve yönlendirme gibi mikro görevler için.",
    description:
      "GPT-5.4 nano, OpenAI kataloğundaki en düşük maliyetli seçenektir. Niyet sınıflandırma, istek yönlendirme, basit çıkarım ve ön filtreleme gibi tek adımlı görevler için tasarlanmıştır. Önbellek okuma fiyatı 0,02 $/1M ile neredeyse ihmal edilebilir.",
    strengths: [
      "Katalogdaki en düşük maliyet",
      "400 bin token bağlam bu fiyata olağanüstü",
      "Yüksek hacimli işlerde çok düşük gecikme",
    ],
    weaknesses: [
      "Akıl yürütme yeteneği çok sınırlı",
      "Görsel girdi desteklemez",
      "Uzun veya yaratıcı metin üretimine uygun değil",
    ],
    useCases: [
      "Niyet sınıflandırma ve istek yönlendirme",
      "Büyük ajan sistemlerinde ön filtreleme",
      "Basit veri çıkarımı",
    ],
    docsUrl: "https://developers.openai.com/api/docs/models/gpt-5.4-nano",
    source: OPENAI_MODEL_SRC("gpt-5.4-nano"),
  },
  {
    slug: "gpt-5-4-pro",
    name: "GPT-5.4 Pro",
    providerId: "openai",
    apiId: "gpt-5.4-pro",
    license: "kapali",
    contextWindow: 1_050_000,
    maxOutput: 128_000,
    pricing: {
      input: 30,
      output: 180,
      tiers: [{ over: 272_000, input: 60, output: 270 }],
    },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
    ],
    summary:
      "Maliyetin önemsiz, doğruluğun kritik olduğu durumlar için en yüksek hesaplama katmanı.",
    description:
      "GPT-5.4 Pro, istek başına çok daha fazla hesaplama harcayan bir akıl yürütme katmanıdır. Çıktı fiyatı 180 $/1M ile kataloğun en yükseğidir; yalnızca hatanın maliyetinin token maliyetinden çok daha yüksek olduğu senaryolarda mantıklıdır.",
    strengths: [
      "En zor matematik ve akıl yürütme problemlerinde en yüksek isabet",
      "1 milyon token bağlam",
      "Kritik kararlarda doğrulama katmanı olarak kullanılabilir",
    ],
    weaknesses: [
      "Aşırı yüksek fiyat — rutin kullanım için uygun değil",
      "Yüksek gecikme",
      "Önbellek indirimi listelenmiyor",
    ],
    useCases: [
      "Bilimsel ve finansal modelleme doğrulaması",
      "Yüksek riskli kararlarda ikinci görüş",
      "Zor kıyaslama problemleri",
    ],
    docsUrl: "https://developers.openai.com/api/docs/models/gpt-5.4-pro",
    source: OPENAI_MODEL_SRC("gpt-5.4-pro"),
  },

  // ------------------------------------------------------------------- Google
  {
    slug: "gemini-3-8-flash",
    name: "Gemini 3.8 Flash",
    providerId: "google",
    apiId: "gemini-3.8-flash",
    license: "kapali",
    contextWindow: 1_048_576,
    maxOutput: 65_536,
    pricing: {
      input: 1.5,
      output: 7.5,
      cachedInput: 0.15,
      promo: { input: 0.75, output: 3.75, until: "2026-12-31" },
      note: "Tanıtım döneminde önbellekli girdi 0,075 $/1M token",
    },
    inputModalities: ["metin", "gorsel", "ses", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Google'ın uzun soluklu kod ve ajan işleri için geliştirdiği en güçlü Flash modeli.",
    description:
      "Gemini 3.8 Flash, 3.7 Flash'tan yalnızca üç hafta sonra gelen ve daha uzun ajan döngülerine odaklanan güncel Flash modelidir. Metin, görsel, ses, video ve PDF girdilerini işler; ayarlanabilir akıl yürütme ile bilgisayar kullanımı, arama ve kod çalıştırma araçlarını destekler. Daha yüksek çaba düzeylerinde fazladan düşünme ve araç çağrıları yaptığı için hız kadar toplam token tüketimini de ölçmek gerekir.",
    strengths: [
      "Metin, görsel, ses ve video girdisini tek modelde işler",
      "1 milyon token bağlam ve kapsamlı yerleşik araç desteği",
      "2026 sonuna kadar yarı fiyatlı tanıtım tarifesi",
    ],
    weaknesses: [
      "Zor görevlerde daha fazla akıl yürütme token'ı tüketebilir",
      "Çıktısı yalnızca metindir; medya üretmez",
      "Tanıtım fiyatı 2027 başında iki katına çıkacak",
    ],
    useCases: [
      "Uzun soluklu yazılım geliştirme ajanları",
      "Video, ses ve belge içeren çok kipli analiz",
      "Bilgisayar ve arama araçları kullanan kurumsal iş akışları",
    ],
    docsUrl: "https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash",
    source: GOOGLE_38_SRC,
  },
  {
    slug: "gemini-3-1-pro",
    name: "Gemini 3.1 Pro",
    providerId: "google",
    apiId: "gemini-3.1-pro-preview",
    license: "kapali",
    contextWindow: 1_048_576,
    maxOutput: 65_536,
    pricing: {
      input: 2,
      output: 12,
      tiers: [{ over: 200_000, input: 4, output: 18 }],
    },
    inputModalities: ["metin", "gorsel", "ses", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "1.048.576 token bağlam; video dahil dört kipte girdi alan çok kipli Pro ön izlemesi.",
    description:
      "Gemini 3.1 Pro, 1.048.576 token bağlam penceresine sahip bir ön izleme modelidir. Metin, görsel, ses, video ve PDF'yi doğrudan girdi olarak kabul eder. 200 bin token'ı aşan istemlerde hem girdi hem çıktı fiyatı daha yüksek kademeye geçer.",
    strengths: [
      "1.048.576 token bağlam ve 65.536 token çıktı sınırı",
      "Video ve ses dahil dört kipte doğrudan girdi",
      "Toplu işlem API'sinde %50 indirim",
    ],
    weaknesses: [
      "200 bin token üstünde fiyat iki katına çıkıyor",
      "Ön izleme (preview) sürümü — API'si değişebilir",
      "Ücretsiz katmanda kullanılamaz",
    ],
    useCases: [
      "Uzun video ve toplantı kaydı analizi",
      "Tüm kod tabanını tek istemde inceleme",
      "Çok kipli araştırma ve raporlama",
    ],
    docsUrl: "https://ai.google.dev/gemini-api/docs/models/gemini-3.1-pro-preview",
    source: GOOGLE_SRC,
  },
  {
    slug: "gemini-3-6-flash",
    name: "Gemini 3.6 Flash",
    providerId: "google",
    apiId: "gemini-3.6-flash",
    license: "kapali",
    contextWindow: 1_048_576,
    maxOutput: 65_536,
    pricing: {
      input: 1.5,
      output: 7.5,
      cachedInput: 0.15,
      promo: { input: 0.75, output: 3.75, until: "2026-12-31" },
    },
    inputModalities: ["metin", "gorsel", "ses", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Gemini'nin önceki Flash nesli; süreli indirimle 1 milyon bağlamı ve çok kipli girdiyi ucuza sunar.",
    description:
      "Gemini 3.6 Flash, Google'ın hız odaklı katmanının önceki nesil üyesidir. 2026 sonuna kadar 0,75 $ girdi ve 3,75 $ çıktı tanıtım fiyatı uygulanır; 1 Ocak 2027'de liste fiyatı 1,50 $ / 7,50 $ olacaktır. Ücretsiz katmanda da sınırlı erişim sunar.",
    strengths: [
      "Çok kipli girdiyi düşük fiyata sunar",
      "Ücretsiz katman ile hızlı prototipleme",
      "1 milyon token bağlam",
    ],
    weaknesses: [
      "Pro katmanına göre akıl yürütme derinliği sınırlı",
      "Çıktı fiyatı DeepSeek ve Qwen muadillerinden yüksek",
      "Model sürümleri hızlı değişiyor",
    ],
    useCases: [
      "Çok kipli sohbet uygulamaları",
      "Görsel ve ses içerikli belge işleme",
      "Yüksek hacimli üretim yükleri",
    ],
    docsUrl: "https://ai.google.dev/gemini-api/docs/models/gemini-3.6-flash",
    source: GOOGLE_SRC,
  },
  {
    slug: "gemini-3-5-flash",
    name: "Gemini 3.5 Flash",
    providerId: "google",
    apiId: "gemini-3.5-flash",
    license: "kapali",
    contextWindow: 1_048_576,
    maxOutput: 65_536,
    pricing: { input: 1.5, output: 9, cachedInput: 0.15 },
    inputModalities: ["metin", "gorsel", "ses", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Yaygın kullanılan önceki nesil Flash; olgun ekosistem ve geniş platform desteği.",
    description:
      "Gemini 3.5 Flash, Google'ın en çok konuşlandırılan modellerinden biridir. 3.6 Flash ile aynı girdi fiyatına sahip olsa da çıktıda biraz daha pahalıdır. Vertex AI üzerinde kurumsal dağıtımı olgunlaşmıştır.",
    strengths: [
      "Olgun ve iyi test edilmiş davranış",
      "Vertex AI'da güçlü kurumsal destek",
      "Çok kipli girdi desteği",
    ],
    weaknesses: [
      "3.6 Flash aynı girdi fiyatına daha ucuz çıktı veriyor",
      "Akıl yürütmede Pro katmanının gerisinde",
      "Uzun bağlamda gecikme artabilir",
    ],
    useCases: [
      "Kurumsal Vertex AI dağıtımları",
      "Çok kipli içerik analizi",
      "Genel amaçlı asistanlar",
    ],
    docsUrl: "https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash",
    source: GOOGLE_SRC,
  },
  {
    slug: "gemini-3-5-flash-lite",
    name: "Gemini 3.5 Flash-Lite",
    providerId: "google",
    apiId: "gemini-3.5-flash-lite",
    license: "kapali",
    contextWindow: 1_048_576,
    maxOutput: 65_536,
    pricing: { input: 0.3, output: 2.5, cachedInput: 0.03 },
    inputModalities: ["metin", "gorsel", "ses", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "gorsel-anlama",
      "arac-kullanimi",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "1 milyon token bağlamı 0,30 $ girdi fiyatıyla sunan ekonomik seçenek.",
    description:
      "Gemini 3.5 Flash-Lite, geniş bağlam penceresini çok düşük bir maliyetle birleştirir. Büyük belge kümelerini tarayan RAG hatları ve yüksek hacimli sınıflandırma işleri için güçlü bir fiyat/bağlam oranı sunar.",
    strengths: [
      "1 milyon token bağlamı çok ucuza sunar",
      "Ücretsiz katman desteği",
      "Yüksek hacimli işlerde düşük gecikme",
    ],
    weaknesses: [
      "Akıl yürütme yeteneği sınırlı",
      "Karmaşık çok adımlı görevlerde üst katmanların gerisinde",
      "Karmaşık kod görevlerinde zayıf",
    ],
    useCases: [
      "Büyük belge kümelerinde RAG",
      "Toplu sınıflandırma ve etiketleme",
      "Ekonomik özetleme hatları",
    ],
    docsUrl: "https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite",
    source: GOOGLE_SRC,
  },
  {
    slug: "gemini-3-1-flash-lite",
    name: "Gemini 3.1 Flash-Lite",
    providerId: "google",
    apiId: "gemini-3.1-flash-lite",
    license: "kapali",
    contextWindow: 1_048_576,
    maxOutput: 65_536,
    pricing: {
      input: 0.25,
      output: 1.5,
      cachedInput: 0.025,
      note: "Ses girdisi 0,50 $/1M olarak ücretlendirilir",
    },
    inputModalities: ["metin", "gorsel", "ses", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "gorsel-anlama",
      "arac-kullanimi",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Gemini kataloğunun bütçe tabanı; çok kipli girdiyi en düşük fiyata sunar.",
    description:
      "Gemini 3.1 Flash-Lite, Google'ın en uygun fiyatlı güncel modelidir. Metin, görsel ve video girdisi 0,25 $/1M, ses girdisi ise 0,50 $/1M olarak ücretlendirilir. Bu fiyata çok kipli girdi sunan başka bir model bulmak zordur.",
    strengths: [
      "Çok kipli girdiyi kataloğun en düşük fiyatına sunar",
      "1 milyon token bağlam",
      "Ücretsiz katman desteği",
    ],
    weaknesses: [
      "Ses girdisi iki kat ücretlendirilir",
      "Akıl yürütme derinliği düşük",
      "Uzun çıktı üretiminde tutarlılık sorunları",
    ],
    useCases: [
      "Ekonomik görsel ve video etiketleme",
      "Yüksek hacimli çok kipli veri işleme",
      "Prototipleme ve deneysel projeler",
    ],
    docsUrl: "https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite",
    source: GOOGLE_SRC,
  },

  // ---------------------------------------------------------------------- xAI
  {
    slug: "grok-4-6",
    name: "Grok 4.6",
    providerId: "xai",
    apiId: "grok-4.6",
    license: "kapali",
    contextWindow: 500_000,
    pricing: {
      input: 2,
      output: 6,
      cachedInput: 0.5,
      tiers: [
        { over: 200_000, input: 4, output: 12, cachedInput: 1 },
      ],
    },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
    ],
    summary:
      "xAI'ın uzun çalışan ajanlar, kod ve görsel iş akışları için güncel amiral gemisi.",
    description:
      "Grok 4.6, Grok 4.5'in üzerine uzun süre çalışan ajanlar ve daha iddialı etkileşimli ile görsel işler için kurulmuştur. Metin ve görsel girdi, yapılandırılmış çıktı, araç çağırma ve dört akıl yürütme düzeyi sunar. 200 bin token'a ulaşan istemlerde tüm girdi ve çıktı iki kat fiyatlanır; uzun bağlam bütçesi bu eşik üzerinden hesaplanmalıdır.",
    strengths: [
      "Kod, ajan ve görsel işlerde güncel xAI amiral gemisi",
      "Dört düzeyde ayarlanabilir akıl yürütme",
      "İşlev çağırma ve yapılandırılmış çıktı desteği",
    ],
    weaknesses: [
      "200 bin token'dan itibaren fiyat iki katına çıkar",
      "500 bin token bağlam bazı 1M rakiplerinden daha dar",
      "Toplu işlem API'si desteklenmiyor",
    ],
    useCases: [
      "Uzun süre çalışan kod ve bakım ajanları",
      "Görsel arayüz ve etkileşim analizi",
      "Araç kullanan bilgi ve araştırma iş akışları",
    ],
    docsUrl: "https://docs.x.ai/developers/models/grok-4.6",
    source: XAI_46_SRC,
  },
  {
    slug: "grok-4-5",
    name: "Grok 4.5",
    providerId: "xai",
    apiId: "grok-4.5",
    license: "kapali",
    contextWindow: 500_000,
    pricing: {
      input: 2,
      output: 6,
      cachedInput: 0.3,
      tiers: [{ over: 200_000, input: 4, output: 12, cachedInput: 0.6 }],
    },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
    ],
    summary:
      "xAI'ın amiral gemisi; isteğe bağlı X araması ile güncel veriye erişebilir.",
    description:
      "Grok 4.5, xAI'ın güncel amiral gemisidir. Model kendi başına güncel olayları bilmez — bilgisi eğitim verisiyle sınırlıdır (kesim tarihi 1 Şubat 2026). Ayırt edici yanı, sunucu tarafında etkinleştirilebilen X araması aracıdır: açıldığında X gönderilerini, profillerini ve konu başlıklarını sorgulayarak yanıt üretir. Bu araç ayrıca ücretlendirilir (1.000 çağrı başına 5 $). Çıktı fiyatı 6 $/1M ile bu yetenek seviyesindeki rakiplerine göre düşüktür.",
    strengths: [
      "X araması aracı — rakiplerinde doğrudan karşılığı yok",
      "Yetenek seviyesine göre düşük çıktı fiyatı",
      "Yapılandırılabilir akıl yürütme derinliği",
    ],
    weaknesses: [
      "500 bin token bağlam, Grok 4.3'ten dar",
      "Güncel veri için ayrıca ücretli arama aracı gerekir",
      "200 bin token üstünde fiyat ikiye katlanır",
    ],
    useCases: [
      "Sosyal medya izleme ve trend analizi",
      "Güncel olay takibi ve haber özetleme",
      "Marka itibarı analizi",
    ],
    docsUrl: "https://docs.x.ai",
    source: XAI_SRC,
  },
  {
    slug: "grok-4-3",
    name: "Grok 4.3",
    providerId: "xai",
    apiId: "grok-4.3",
    license: "kapali",
    contextWindow: 1_000_000,
    pricing: {
      input: 1.25,
      output: 2.5,
      cachedInput: 0.2,
      tiers: [{ over: 200_000, input: 2.5, output: 5, cachedInput: 0.4 }],
    },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "1 milyon token bağlamı 2,50 $ çıktı fiyatıyla sunan çok agresif bir fiyat/performans noktası.",
    description:
      "Grok 4.3, 1 milyon token bağlam penceresini 2,50 $/1M çıktı fiyatıyla birleştirir. Bu, listedeki en iyi bağlam/fiyat oranlarından biridir. Ancak dikkat: istem 200 bin token'ı geçtiğinde fiyat ikiye katlanır, yani asıl uzun bağlam senaryosunda 5 $/1M ödersiniz. Uzun belgelerle çalışan ve bütçesi kısıtlı ekipler için yine de güçlü bir aday. Toplu işlemde ayrıca %20 indirim uygulanır.",
    strengths: [
      "1 milyon bağlamı düşük çıktı fiyatına sunar",
      "İsteğe bağlı X araması aracına erişim",
      "Toplu işlemde %20 indirim",
    ],
    weaknesses: [
      "Grok 4.5'e göre akıl yürütme daha zayıf",
      "200 bin token üstünde fiyat ikiye katlanır",
      "Belgelendirme rakiplerine göre daha az olgun",
    ],
    useCases: [
      "Uzun belge analizi",
      "Bütçe kısıtlı ajan sistemleri",
      "Yüksek hacimli metin üretimi",
    ],
    docsUrl: "https://docs.x.ai",
    source: XAI_SRC,
  },

  // ----------------------------------------------------------------- DeepSeek
  {
    slug: "deepseek-v4-pro",
    name: "DeepSeek V4 Pro",
    providerId: "deepseek",
    apiId: "deepseek-v4-pro",
    license: "kapali",
    contextWindow: 1_000_000,
    maxOutput: 384_000,
    pricing: {
      input: 1.32,
      output: 3.96,
      cachedInput: 0.044,
      note: "Hafta içi 01:00–04:00 ve 06:00–10:00 UTC tepe fiyatı gösterilir; diğer saatlerde girdi, çıktı ve önbellek fiyatları yarıya iner",
    },
    inputModalities: ["metin"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
    ],
    summary:
      "Saat bazlı tarifesi ve agresif önbellek indirimiyle maliyet odaklı Çinli amiral gemisi.",
    description:
      "DeepSeek V4 Pro, 1 milyon token bağlam penceresini saat bazlı bir tarifeyle sunar. Katalog ihtiyatlı olmak için hafta içi tepe fiyatını gösterir: 1,32 $ girdi ve 3,96 $ çıktı; belirtilen tepe saatlerinin dışında bütün token fiyatları yarıya iner. Önbellek isabet fiyatlandırması yine çok agresiftir.",
    strengths: [
      "Sektörün en iyi fiyat/performans oranlarından biri",
      "Sektörün en agresif önbellek isabet indirimi",
      "1 milyon token bağlam",
    ],
    weaknesses: [
      "Veriler Çin'de işlenir — KVKK ve kurumsal uyum riski",
      "Görsel girdi desteklemez",
      "Türkçe performansı Batılı muadillerinin gerisinde olabilir",
    ],
    useCases: [
      "Maliyet kritik yüksek hacimli iş yükleri",
      "Kod üretimi ve inceleme",
      "Deneysel ve akademik projeler",
    ],
    docsUrl: "https://api-docs.deepseek.com",
    source: DEEPSEEK_SRC,
  },
  {
    slug: "deepseek-v4-flash",
    name: "DeepSeek V4 Flash",
    providerId: "deepseek",
    apiId: "deepseek-v4-flash",
    license: "kapali",
    contextWindow: 1_000_000,
    maxOutput: 384_000,
    pricing: {
      input: 0.44,
      output: 1.32,
      cachedInput: 0.014,
      note: "Hafta içi 01:00–04:00 ve 06:00–10:00 UTC tepe fiyatı gösterilir; diğer saatlerde girdi, çıktı ve önbellek fiyatları yarıya iner",
    },
    inputModalities: ["metin"],
    outputModalities: ["metin"],
    capabilities: ["arac-kullanimi", "kod", "uzun-baglam", "onbellekleme"],
    summary:
      "1 milyon token bağlamı saat bazlı tepe/yoğunluk dışı tarifeyle sunan hızlı model.",
    description:
      "DeepSeek V4 Flash, V4 Pro'nun hız ve maliyet odaklı sürümüdür. Katalog hafta içi tepe tarifesini gösterir: 0,44 $ girdi ve 1,32 $ çıktı; diğer saatlerde ücretler yarıya iner. Ölçek ekonomisinin belirleyici olduğu yüksek hacimli sistemlerde tercih edilir.",
    strengths: [
      "Kapalı modeller arasında en düşük maliyetlerden biri",
      "1 milyon token bağlam",
      "Çok yüksek istek hacmini kaldırabilir",
    ],
    weaknesses: [
      "Veri Çin'de işlenir — uyumluluk riski",
      "Akıl yürütme sınırlı",
      "Çok kipli girdi yok",
    ],
    useCases: [
      "Milyonlarca istekli üretim sistemleri",
      "Ekonomik özetleme ve çeviri",
      "Toplu veri işleme",
    ],
    docsUrl: "https://api-docs.deepseek.com",
    source: DEEPSEEK_SRC,
  },

  // --------------------------------------------------------------------- Meta
  {
    slug: "llama-4-scout",
    name: "Llama 4 Scout",
    providerId: "meta",
    apiId: "meta-llama/Llama-4-Scout",
    license: "acik-agirlik",
    contextWindow: 10_000_000,
    pricing: null,
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "ince-ayar",
      "yerel-calisma",
    ],
    summary:
      "10 milyon token bağlamlı açık ağırlıklı model; ağırlıklarını indirip kendi sunucunuzda çalıştırabilirsiniz.",
    description:
      "Llama 4 Scout, 10 milyon token ile listedeki en geniş bağlam penceresine sahip modeldir ve ağırlıkları açıktır. Token başına ücret ödemezsiniz; bunun yerine GPU altyapı maliyetini üstlenirsiniz. Verinin kurum dışına çıkmaması gereken senaryolarda belirleyici avantaj sağlar.",
    strengths: [
      "10 milyon token — listedeki en geniş bağlam penceresi",
      "Veri tamamen kendi altyapınızda kalır (KVKK uyumu kolay)",
      "Token başına ücret yok, ince ayar yapılabilir",
    ],
    weaknesses: [
      "GPU altyapısı gerekir — saatlik 0,50-5 $ arası bulut maliyeti",
      "Ölçekleme, izleme ve bakım sizin sorumluluğunuzda",
      "Kapalı amiral gemilerinin akıl yürütme seviyesinin gerisinde",
    ],
    useCases: [
      "Veri egemenliği zorunlu kurumsal dağıtımlar",
      "Alan odaklı ince ayar projeleri",
      "Devasa bağlam gerektiren araştırma çalışmaları",
    ],
    docsUrl: "https://www.llama.com",
    source: META_SRC,
  },
  {
    slug: "llama-4-maverick",
    name: "Llama 4 Maverick",
    providerId: "meta",
    apiId: "meta-llama/Llama-4-Maverick",
    license: "acik-agirlik",
    contextWindow: 1_000_000,
    parameters: 400,
    pricing: null,
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "ince-ayar",
    ],
    summary:
      "400 milyar parametreli açık ağırlıklı amiral gemi; en güçlü açık modellerden biri.",
    description:
      "Llama 4 Maverick, Meta'nın 400 milyar parametreli açık ağırlıklı modelidir ve 1 milyon token bağlam sunar. Scout'a göre daha güçlü akıl yürütme yeteneğine sahiptir ancak çalıştırmak için çok daha fazla GPU belleği gerektirir. Sunucusuz sağlayıcılar üzerinden yaklaşık 0,27 $ / 0,85 $ fiyatlarla da erişilebilir.",
    strengths: [
      "Açık modeller arasında en güçlü akıl yürütmelerden biri",
      "İnce ayar ve tam özelleştirme imkânı",
      "Birden fazla barındırma sağlayıcısı arasında seçim yapabilirsiniz",
    ],
    weaknesses: [
      "400B parametre — ciddi GPU yatırımı gerektirir",
      "Kendi barındırmanız hâlinde işletme yükü yüksek",
      "En güncel kapalı modellerin gerisinde",
    ],
    useCases: [
      "Kurum içi özel model dağıtımları",
      "Alan uzmanlığı için ince ayar",
      "Sağlayıcı bağımlılığından kaçınmak isteyen projeler",
    ],
    docsUrl: "https://www.llama.com",
    source: META_SRC,
  },

  // ------------------------------------------------------------------ Mistral
  {
    slug: "mistral-large-3",
    name: "Mistral Large 3",
    providerId: "mistral",
    apiId: "mistral-large-2512",
    license: "acik-agirlik",
    contextWindow: 256_000,
    pricing: { input: 0.5, output: 1.5 },
    parameters: 675,
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Avrupa merkezli amiral gemi; GDPR/KVKK uyumu ve veri egemenliği önceliği olan kurumlar için.",
    description:
      "Mistral Large 3, Fransa merkezli Mistral AI'ın amiral gemisidir. Teknik özelliklerinden çok konumlanmasıyla öne çıkar: veriler Avrupa'da işlenir, bu da GDPR ve KVKK uyumluluğunu ABD ve Çin merkezli sağlayıcılara göre çok daha basit hâle getirir. 0,50 $ / 1,50 $ fiyatlandırması bu kalite seviyesi için rekabetçidir.",
    strengths: [
      "Avrupa'da veri işleme — GDPR/KVKK uyumu kolay",
      "Kalite seviyesine göre çok rekabetçi fiyat",
      "Kurumsal dağıtım ve şirket içi kurulum seçenekleri",
    ],
    weaknesses: [
      "256 bin token bağlam — 1M sunan rakiplerinin gerisinde",
      "Akıl yürütmede en üst kademe modellerin altında",
      "Ekosistem ABD'li sağlayıcılara göre küçük",
    ],
    useCases: [
      "KVKK/GDPR hassasiyeti olan kurumsal uygulamalar",
      "Kamu ve finans sektörü projeleri",
      "Avrupa dilleri ağırlıklı içerik işleme",
    ],
    docsUrl: "https://docs.mistral.ai",
    source: MISTRAL_LARGE_SRC,
  },
  {
    slug: "mistral-small-4",
    name: "Mistral Small 4",
    providerId: "mistral",
    apiId: "mistral-small-2603",
    license: "acik-agirlik",
    contextWindow: 256_000,
    pricing: { input: 0.15, output: 0.6 },
    parameters: 119,
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Mistral'ın ekonomik katmanı; Avrupa veri işleme garantisini düşük maliyetle birleştirir.",
    description:
      "Mistral Small 4, Large 3 ile aynı 256 bin token bağlamı çok daha düşük bir fiyata sunar. Avrupa'da veri işleme avantajını korurken maliyet duyarlı iş yüklerine hitap eder. Yüksek hacimli sınıflandırma ve özetleme için uygun bir denge noktasıdır.",
    strengths: [
      "Düşük maliyetle Avrupa veri işleme garantisi",
      "256 bin token bağlam bu fiyata iyi",
      "Görsel girdi desteği",
    ],
    weaknesses: [
      "Karmaşık akıl yürütmede zayıf",
      "DeepSeek ve Qwen muadilleri daha ucuz",
      "Uzun bağlam gerektiren işlere uygun değil",
    ],
    useCases: [
      "Uyumluluk gerektiren yüksek hacimli işler",
      "Kurumsal belge sınıflandırma",
      "Ekonomik özetleme hatları",
    ],
    docsUrl: "https://docs.mistral.ai",
    source: MISTRAL_SMALL_SRC,
  },

  // ------------------------------------------------------------------ Alibaba
  {
    slug: "qwen-3-8-max",
    name: "Qwen3.8 Max",
    providerId: "alibaba",
    apiId: "qwen3.8-max",
    license: "acik-agirlik",
    contextWindow: 1_000_000,
    maxOutput: 131_072,
    pricing: { input: 1.65, output: 4.951, cachedInput: 0.206 },
    parameters: 2_400,
    inputModalities: ["metin", "gorsel", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "yerel-calisma",
    ],
    summary:
      "Qwen'in 2,4 trilyon parametreli açık ağırlıklı amiral gemisi; API sürümü yerel görsel zekâ sunar.",
    description:
      "Qwen3.8 Max, 2,4 trilyon toplam ve yaklaşık 95 milyar etkin parametreli Qwen amiral gemisidir. Alibaba'nın barındırılan API sürümü metin, görsel ve video girdisini 1 milyon token bağlamla işler. İndirilebilir Qwen3.8-2.4T-A95B ağırlıkları ise metin odaklıdır, akıl yürütmeyi zorunlu tutar ve yerelde aynı bulut özelliklerinin tamamını sunmaz; iki dağıtım biçimini eşdeğer varsaymamak gerekir.",
    strengths: [
      "Açık ağırlıkta amiral gemisi ölçeği ve yerel dağıtım seçeneği",
      "API'de 1 milyon token bağlam ile görsel ve video girdisi",
      "131 bin token'a kadar uzun çıktı üretimi",
    ],
    weaknesses: [
      "2,4 trilyon parametreyi yerelde çalıştırmak çok ağır altyapı ister",
      "Açık ağırlık sürümü bulut API'sinin görsel ve araç özelliklerini bire bir taşımaz",
      "Fiyat bölgeye göre değişir; katalog global ABD tarifesini gösterir",
    ],
    useCases: [
      "Büyük kod tabanlarında uzun soluklu ajan çalışması",
      "Çok uzun belge ve video arşivlerinde analiz",
      "Büyük kurumlarda özelleştirilebilir yerel model dağıtımı",
    ],
    docsUrl: "https://www.alibabacloud.com/help/en/model-studio/qwen3-8-max",
    source: QWEN_38_MAX_SRC,
  },
  {
    slug: "qwen-3-8-flash",
    name: "Qwen3.8 Flash",
    providerId: "alibaba",
    apiId: "qwen3.8-flash",
    license: "acik-agirlik",
    contextWindow: 1_000_000,
    maxOutput: 131_072,
    pricing: { input: 0.16, output: 0.47, cachedInput: 0.016 },
    parameters: 176,
    inputModalities: ["metin", "gorsel", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "yerel-calisma",
    ],
    summary:
      "6 milyar etkin parametreyle çalışan, multimodal ve açık ağırlıklı fiyat/performans modeli.",
    description:
      "Qwen3.8 Flash, 125 milyar ana model parametresi ile 51 milyar N-gram gömme parametresini birleştiren ve token başına yalnızca 6 milyar parametreyi etkinleştiren açık ağırlıklı bir MoE modelidir. API sürümü metin, görsel ve video girdisiyle 1 milyon token bağlam sunar. Düşük fiyatı ve araç odaklı tasarımı onu yüksek hacimli kod, yardımcı ajan ve içerik işleme görevleri için güçlü bir seçenek yapar.",
    strengths: [
      "0,16 $ / 0,47 $ ile güçlü fiyat/performans oranı",
      "1 milyon token bağlam ve 131 bin token çıktı sınırı",
      "Açık ağırlık, multimodal girdi ve yalnızca 6B etkin parametre",
    ],
    weaknesses: [
      "Yerel sürümde 1M bağlam için ek YaRN yapılandırması gerekebilir",
      "Max katmanına göre zor akıl yürütme tavanı daha düşük",
      "Fiyat ve kullanılabilirlik Alibaba bölgesine göre değişebilir",
    ],
    useCases: [
      "Yüksek hacimli kod ve yardımcı ajan iş yükleri",
      "Ekonomik görsel ve video anlayışı",
      "Kendi altyapısında düşük etkin-parametreli uzun bağlam dağıtımı",
    ],
    docsUrl: "https://help.aliyun.com/en/model-studio/qwen3-8-flash",
    source: QWEN_38_FLASH_SRC,
  },
  {
    slug: "qwen-3-7-plus",
    name: "Qwen3.7 Plus",
    providerId: "alibaba",
    apiId: "qwen3.7-plus",
    license: "kapali",
    contextWindow: 1_000_000,
    maxOutput: 131_072,
    pricing: {
      input: 0.4,
      output: 1.6,
      tiers: [{ over: 256_000, input: 1.2, output: 4.8 }],
      // İndirimin ne zaman biteceği açıklanmadığı için `promo` olarak
      // yapılandırılamıyor: `until` alanına yazacak doğrulanmış bir tarih yok.
      note: "Liste fiyatına şu anda geçici %20 indirim uygulanıyor",
    },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
    ],
    summary:
      "Alibaba'nın dengeli katmanı; 1 milyon bağlam ve tam araç desteğini düşük fiyatla birleştirir.",
    description:
      "Qwen3.7 Plus, Alibaba'nın dengeli katmanıdır ve sağlayıcının kendi karşılaştırma tablosunda GPT-5.4, Claude Sonnet 4.6 ve Gemini 3 Pro'nun muadili olarak konumlandırılır. 1 milyon token bağlam penceresini tam araç çağırma desteğiyle sunar; Alibaba onu sohbet botları, içerik üretimi, özetleme ve belge işleme için başlangıç noktası olarak önerir. Fiyatın 256 bin token üstünde üç katına çıktığını hesaba katın — asıl uzun bağlam senaryosunda maliyet 1,20 $ / 4,80 $ olur.",
    strengths: [
      "1 milyon bağlamı tam araç desteğiyle düşük fiyata sunar",
      "Alibaba'nın kendi eşleştirmesinde Sonnet/Gemini Pro katmanında",
      "Bağlam önbelleklemede indirim uygulanır",
    ],
    weaknesses: [
      "256 bin token üstünde fiyat üç katına çıkar",
      "Veri Çin'de işlenir — uyumluluk riski",
      "Türkçe performansı için ayrı test gerekir",
    ],
    useCases: [
      "Çok dilli içerik üretimi ve özetleme",
      "Büyük kod tabanlarında ajan destekli çalışma",
      "Maliyet duyarlı uzun bağlam işleri",
    ],
    docsUrl: "https://www.alibabacloud.com/help/en/model-studio/qwen3-7-plus",
    source: ALIBABA_SRC,
  },
  {
    slug: "qwen-3-7-flash",
    name: "Qwen3.7 Flash",
    providerId: "alibaba",
    apiId: "qwen3.7-flash",
    license: "kapali",
    contextWindow: 1_000_000,
    pricing: {
      input: 0.03,
      output: 0.13,
      tiers: [
        { over: 32_000, input: 0.1, output: 0.4 },
        { over: 256_000, input: 0.2, output: 0.8 },
      ],
    },
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "arac-kullanimi",
      "gorsel-anlama",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Kısa istemlerde listedeki en ucuz model; fiyat istem uzadıkça üç kademede yükselir.",
    description:
      "Qwen3.7 Flash, Alibaba'nın hafif ve düşük maliyetli katmanıdır; sağlayıcının kendi eşleştirmesinde GPT-5.4-mini, Claude Haiku 4.5 ve Gemini 3.1 Flash ile aynı gruptadır. Fiyatlandırması üç kademelidir ve bu modeli değerlendirirken en kritik nokta budur: 32 bin token'a kadar 0,03 $ / 0,13 $ ile listenin en ucuzudur, ancak 1 milyon token'lık bir istemde 0,20 $ / 0,80 $ öder — yani yaklaşık altı katı. Kısa ve yüksek hacimli isteklerde çok verimli, uzun bağlamda ise avantajı belirgin biçimde azalır. Toplu işlemde ayrıca %50 indirim uygulanır.",
    strengths: [
      "Kısa istemlerde listedeki en düşük fiyat",
      "1 milyon bağlam ve görsel girdi desteği",
      "Toplu işlemde %50, önbelleklemede ek indirim",
    ],
    weaknesses: [
      "Fiyat üç kademede yükselir — uzun bağlamda ucuzluğu kaybolur",
      "Akıl yürütme yeteneği Plus katmanının gerisinde",
      "Veri Çin'de işlenir",
    ],
    useCases: [
      "Yüksek hacimli kısa istekler ve sınıflandırma",
      "Ekonomik görsel etiketleme",
      "Maliyet duyarlı çeviri ve özetleme",
    ],
    docsUrl: "https://www.alibabacloud.com/help/en/model-studio/text-generation-model/",
    source: ALIBABA_SRC,
  },

  // ---------------------------------------------------------------------- Z.ai
  {
    slug: "glm-5-3",
    name: "GLM-5.3",
    providerId: "zai",
    apiId: "glm-5.3",
    license: "acik-agirlik",
    contextWindow: 1_000_000,
    maxOutput: 128_000,
    pricing: { input: 1.4, output: 4.4, cachedInput: 0.26 },
    parameters: 753,
    inputModalities: ["metin"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "yerel-calisma",
    ],
    summary:
      "Z.ai'ın kod ve uzun soluklu ajan görevlerine odaklanan açık ağırlıklı amiral gemisi.",
    description:
      "GLM-5.3, GLM-5.2 tabanı üzerinde genişletilmiş son eğitimle güçlendirilen 753 milyar parametreli açık ağırlıklı modeldir. Metin girdisiyle 1 milyon token bağlam ve 128 bin token çıktı sunar. Akıl yürütme her zaman açıktır; low, high ve max düzeyleri maliyet ile derinlik arasında ayar yapmayı sağlar.",
    strengths: [
      "Açık ağırlıkta güçlü kod ve uzun soluklu ajan performansı",
      "1 milyon token bağlam ve 128 bin token çıktı",
      "OpenAI, Responses ve Anthropic uyumlu API seçenekleri",
    ],
    weaknesses: [
      "Yalnız metin girdisi kabul eder",
      "Akıl yürütme kapatılamaz",
      "753B parametre yerel çalıştırmada ciddi donanım gerektirir",
    ],
    useCases: [
      "Büyük kod tabanlarında otonom geliştirme",
      "Uzun bağlamlı araştırma ve belge analizi",
      "Özelleştirilebilir kurum içi ajan altyapıları",
    ],
    docsUrl: "https://docs.z.ai/guides/llm/glm-5.3",
    source: ZAI_PRICING_SRC,
  },
  {
    slug: "glm-5-3-flash",
    name: "GLM-5.3 Flash",
    providerId: "zai",
    apiId: "glm-5.3-flash",
    license: "acik-agirlik",
    contextWindow: 1_000_000,
    maxOutput: 128_000,
    pricing: {
      input: 0.15,
      output: 0.5,
      cachedInput: 0.03,
      promo: { input: 0.075, output: 0.25, until: "2026-09-09" },
      note: "Tanıtım döneminde önbellekli girdi 0,015 $/1M token",
    },
    parameters: 320,
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "yerel-calisma",
    ],
    summary:
      "18 milyar etkin parametreli açık multimodal model; uzun bağlamı düşük maliyetle işler.",
    description:
      "GLM-5.3 Flash, 320 milyar toplam ve 18 milyar etkin parametreli, doğrusal ve seyrek dikkati birleştiren açık ağırlıklı bir modeldir. Görsel girdiyi kod, tarayıcı ve arayüz döngülerinin parçası olarak kullanır; 1 milyon token bağlamı korurken GLM-5.3'e göre hesaplama ve KV önbellek yükünü belirgin biçimde düşürür. Akıl yürütme zorunludur ve çaba düzeyi ayarlanabilir.",
    strengths: [
      "18B etkin parametreyle düşük maliyetli uzun bağlam çıkarımı",
      "Yerel görsel anlayış ve araç kullanan kod döngüleri",
      "Açık ağırlık ve 1 milyon token bağlam",
    ],
    weaknesses: [
      "Akıl yürütme kapatılamaz",
      "320B toplam ağırlık yerel dağıtımda hâlâ güçlü donanım ister",
      "Yarı fiyat kampanyası 9 Eylül 2026'da sona eriyor",
    ],
    useCases: [
      "Görsel geri bildirim kullanan kod ve arayüz ajanları",
      "Uzun belge ve kod tabanı analizi",
      "Maliyet duyarlı yerel veya barındırılmış ajan iş yükleri",
    ],
    docsUrl: "https://docs.z.ai/guides/vlm/glm-5.3-flash",
    source: ZAI_PRICING_SRC,
  },

  // -------------------------------------------------------------------- NVIDIA
  {
    slug: "nemotron-3-5-lightning-30b-a3b",
    name: "Nemotron 3.5 Lightning 30B-A3B",
    providerId: "nvidia",
    apiId: "nvidia/nemotron-3.5-lightning-30b-a3b",
    license: "acik-agirlik",
    contextWindow: 1_000_000,
    pricing: null,
    parameters: 30,
    inputModalities: ["metin"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "yerel-calisma",
    ],
    summary:
      "Yalnızca 3 milyar etkin parametreyle uzun çalışan ajanlara odaklanan açık NVIDIA modeli.",
    description:
      "Nemotron 3.5 Lightning 30B-A3B, 30 milyar toplam ve 3 milyar etkin parametreli Mamba-2, MoE ve dikkat hibritidir. 1 milyon token'a kadar bağlamı düşük etkin hesaplama yüküyle işler; uzun süre çalışan ajanlar, yardımcı ajanlar, RAG ve kod iş akışları için tasarlanmıştır. Model kartındaki NVFP4 sürümü NVIDIA GPU'ları için optimize edilmiştir ve Türkçe resmî desteklenen diller arasında değildir.",
    strengths: [
      "Yalnızca 3B etkin parametreyle verimli çıkarım",
      "1 milyon token'a kadar bağlam",
      "Açık ağırlık ve uzun çalışan ajanlara özel tasarım",
    ],
    weaknesses: [
      "Türkçe resmî desteklenen diller arasında değil",
      "NVFP4 sürümü NVIDIA donanımına güçlü biçimde bağlı",
      "Barındırma maliyeti donanıma göre değiştiği için token fiyatı yok",
    ],
    useCases: [
      "Yüksek çağrı hacimli yardımcı ajan kümeleri",
      "Uzun bağlamlı RAG ve kod asistanları",
      "NVIDIA GPU üzerinde kurum içi model dağıtımı",
    ],
    docsUrl:
      "https://build.nvidia.com/nvidia/nemotron-3.5-lightning-30b-a3b/modelcard",
    source: NVIDIA_NEMOTRON_35_SRC,
  },

  // ------------------------------------------------------------------- Amazon
  {
    slug: "nova-2-lite",
    name: "Nova 2 Lite",
    providerId: "amazon",
    apiId: "amazon.nova-2-lite-v1:0",
    license: "kapali",
    contextWindow: 1_000_000,
    maxOutput: 64_000,
    pricing: { input: 0.33, output: 2.75, cachedInput: 0.0825 },
    inputModalities: ["metin", "gorsel", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
      "ince-ayar",
    ],
    summary:
      "Amazon'un güncel nesli; 1 milyon token bağlamı düşük fiyatla sunan çok kipli akıl yürütme modeli.",
    description:
      "Nova 2 Lite, Amazon'un Nova 2 neslindeki genel kullanıma açık modeldir. Uzatılmış düşünme desteğiyle çok adımlı görevlerde daha isabetli sonuç verir; metnin yanında görsel ve video girdisini de anlar. Web'e bağlanma ve Python çalıştırma gibi yerleşik araçları vardır. Yalnızca Amazon Bedrock üzerinden erişilir, yani faturalandırma AWS hesabınıza işler ve bölge seçimi gecikmeyi doğrudan etkiler.",
    strengths: [
      "1 milyon token bağlam, fiyatına göre sınıfının çok üstünde",
      "Görsel ve video anlama tek modelde",
      "Önbellek yazma ücretsiz, okuma dört kat ucuz",
      "SFT ve pekiştirmeli ince ayar destekliyor",
    ],
    weaknesses: [
      "Yalnızca Bedrock üzerinden erişilebiliyor; ayrı bir AWS kurulumu gerekiyor",
      "Azami çıktı 64 bin token ile bağlam genişliğinin çok altında",
      "Önbellekleme ağırlıklı olarak metin istemleri için",
    ],
    useCases: [
      "Uzun belge ve video arşivlerini tek istemde inceleme",
      "AWS üzerinde çalışan ajan tabanlı iş akışları",
      "Yüksek hacimli müşteri desteği ve otomasyon",
    ],
    docsUrl:
      "https://docs.aws.amazon.com/nova/latest/nova2-userguide/what-is-nova-2.html",
    source: AWS_NOVA2_SRC,
  },
  {
    slug: "nova-premier",
    name: "Nova Premier",
    providerId: "amazon",
    apiId: "amazon.nova-premier-v1:0",
    license: "kapali",
    contextWindow: 1_000_000,
    maxOutput: 10_000,
    pricing: { input: 2.5, output: 12.5, cachedInput: 0.625 },
    inputModalities: ["metin", "gorsel", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
    ],
    summary:
      "Nova 1 neslinin en yetenekli modeli; karmaşık görevler ve model damıtmada öğretmen olarak kullanılır.",
    description:
      "Nova Premier, Amazon'un ilk Nova neslindeki amiral gemisidir. Metin, görsel, video ve belge girdilerini birlikte değerlendirir. Ayırt edici yanı, Bedrock'ın model damıtma akışında öğretmen model olarak kullanılabilmesidir: Premier'in çıktısıyla Pro, Lite veya Micro eğitilerek çok daha ucuz özel modeller üretilir. Kendisi ince ayara açık değildir.",
    strengths: [
      "1 milyon token bağlam",
      "Pro, Lite ve Micro için öğretmen model olabiliyor",
      "Önbellek okuma fiyatı taban girdinin dörtte biri",
    ],
    weaknesses: [
      "İnce ayar desteklemiyor",
      "Azami çıktı yalnızca 10 bin token",
      "Bölge desteği Nova ailesinin geri kalanından dar",
    ],
    useCases: [
      "Karmaşık belge ve video çözümlemesi",
      "Daha ucuz özel modeller için damıtma kaynağı",
      "Kurumsal ajan uygulamaları",
    ],
    docsUrl: "https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html",
    source: AWS_NOVA1_SRC,
  },
  {
    slug: "nova-pro",
    name: "Nova Pro",
    providerId: "amazon",
    apiId: "amazon.nova-pro-v1:0",
    license: "kapali",
    contextWindow: 300_000,
    maxOutput: 10_000,
    pricing: { input: 0.8, output: 3.2, cachedInput: 0.2 },
    inputModalities: ["metin", "gorsel", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "gorsel-anlama",
      "arac-kullanimi",
      "kod",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
      "ince-ayar",
    ],
    summary:
      "Nova 1 neslinin denge noktası; doğruluk, hız ve maliyet arasında geniş bir iş yükü aralığını karşılar.",
    description:
      "Nova Pro, çok kipli girdileri işleyen ve üretim yüklerinin çoğunda önerilen Nova 1 modelidir. İnce ayar, sağlanan iş hacmi (provisioned throughput) ve toplu çıkarım destekler; Lite ile Micro için öğretmen model olarak da kullanılabilir.",
    strengths: [
      "300 bin token bağlam ile görsel ve video anlama",
      "İnce ayar ve sağlanan iş hacmi desteği",
      "Önbellek okuma girdinin dörtte biri fiyatına",
    ],
    weaknesses: [
      "Azami çıktı 10 bin token",
      "Nova 2 nesli çıktıktan sonra fiyat/başarım dengesi geride kaldı",
    ],
    useCases: [
      "Çok kipli sohbet ve belge işleme",
      "Kuruma özel ince ayarlı modeller",
      "Toplu belge çözümleme",
    ],
    docsUrl: "https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html",
    source: AWS_NOVA1_SRC,
  },
  {
    slug: "nova-lite",
    name: "Nova Lite",
    providerId: "amazon",
    apiId: "amazon.nova-lite-v1:0",
    license: "kapali",
    contextWindow: 300_000,
    maxOutput: 10_000,
    pricing: { input: 0.06, output: 0.24, cachedInput: 0.015 },
    inputModalities: ["metin", "gorsel", "video"],
    outputModalities: ["metin"],
    capabilities: [
      "gorsel-anlama",
      "arac-kullanimi",
      "uzun-baglam",
      "onbellekleme",
      "toplu-islem",
      "ince-ayar",
    ],
    summary:
      "Çok düşük maliyetli çok kipli model; görsel ve video girdisini yüksek hızda işler.",
    description:
      "Nova Lite, görsel ve video anlamayı çok düşük bir fiyatla sunan Nova 1 modelidir. 300 bin token bağlamı ve çok kipli girdi desteğiyle, maliyetin belirleyici olduğu yüksek hacimli işler için tasarlanmıştır. İnce ayara açıktır ve Premier ile Pro'dan damıtılabilir.",
    strengths: [
      "Katalogdaki en ucuz çok kipli modellerden",
      "300 bin token bağlam",
      "İnce ayar ve toplu çıkarım desteği",
    ],
    weaknesses: [
      "Akıl yürütme gerektiren işlerde üst sınıf modellerin gerisinde",
      "Azami çıktı 10 bin token",
    ],
    useCases: [
      "Yüksek hacimli görsel ve video etiketleme",
      "Maliyet duyarlı sohbet arayüzleri",
      "Belge sınıflandırma",
    ],
    docsUrl: "https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html",
    source: AWS_NOVA1_SRC,
  },
  {
    slug: "nova-micro",
    name: "Nova Micro",
    providerId: "amazon",
    apiId: "amazon.nova-micro-v1:0",
    license: "kapali",
    contextWindow: 128_000,
    maxOutput: 10_000,
    pricing: { input: 0.035, output: 0.14, cachedInput: 0.0087 },
    inputModalities: ["metin"],
    outputModalities: ["metin"],
    capabilities: [
      "arac-kullanimi",
      "onbellekleme",
      "toplu-islem",
      "ince-ayar",
    ],
    summary:
      "Yalnızca metin işleyen, en düşük gecikmeli ve katalogdaki en ucuz girdi fiyatına sahip model.",
    description:
      "Nova Micro, Nova ailesinin yalnızca metin işleyen en küçük üyesidir. Görsel ve belge desteği yoktur; karşılığında gecikme ve maliyet en düşük seviyededir. Yüksek hacimli, basit ve gecikmeye duyarlı işler için tasarlanmıştır.",
    strengths: [
      "Katalogdaki en düşük girdi fiyatı",
      "En düşük gecikme",
      "İnce ayar ve toplu çıkarım desteği",
    ],
    weaknesses: [
      "Görsel, video ve belge girdisi yok",
      "128 bin token bağlam, Nova ailesinin en darı",
      "Karmaşık akıl yürütme için uygun değil",
    ],
    useCases: [
      "Sınıflandırma ve yönlendirme katmanları",
      "Yüksek hacimli kısa yanıtlar",
      "Gecikmeye duyarlı sohbet",
    ],
    docsUrl: "https://docs.aws.amazon.com/nova/latest/userguide/what-is-nova.html",
    source: AWS_NOVA1_SRC,
  },

  // ---------------------------------------------------------------- Microsoft
  {
    slug: "phi-4-reasoning-vision-15b",
    name: "Phi-4 Reasoning Vision 15B",
    providerId: "microsoft",
    apiId: "microsoft/Phi-4-reasoning-vision-15B",
    license: "acik-agirlik",
    contextWindow: 16_384,
    pricing: null,
    parameters: 15,
    inputModalities: ["metin", "gorsel"],
    outputModalities: ["metin"],
    capabilities: [
      "akil-yurutme",
      "gorsel-anlama",
      "kod",
      "yerel-calisma",
      "ince-ayar",
    ],
    summary:
      "MIT lisanslı 15 milyar parametreli görsel akıl yürütme modeli; diyagram ve arayüz okumaya odaklı.",
    description:
      "Phi-4 Reasoning Vision, Microsoft'un küçük dil modeli ailesini görsel akıl yürütmeye taşıyan üyesidir. Diyagramdan matematik problemi çözme, grafik ve tablo çözümleme gibi işlerde; ayrıca ekran görüntüsünü yorumlayıp arayüz öğesi bulan bilgisayar kullanan ajanlarda kullanılmak üzere eğitilmiştir. MIT lisansıyla yayımlandığı için ticari kullanım dahil serbestçe indirilip çalıştırılabilir.",
    strengths: [
      "MIT lisansı — ticari kullanımda kısıt yok",
      "15 milyar parametreyle tek bir güçlü kartta çalışabilir",
      "Ekran ve arayüz okuma için özel olarak eğitilmiş",
    ],
    weaknesses: [
      "16 bin token bağlam, katalogdaki en dar pencerelerden",
      "Barındırma ve işletme maliyeti size ait",
      "Genel amaçlı sohbet için değil, akıl yürütme görevleri için tasarlanmış",
    ],
    useCases: [
      "Bilgisayar kullanan ajanlar ve arayüz otomasyonu",
      "Bilimsel diyagram ve grafik çözümleme",
      "Yerel çalışan görsel soru-cevap",
    ],
    docsUrl: "https://azure.microsoft.com/en-us/products/phi/",
    source: PHI_VISION_SRC,
  },
  {
    slug: "phi-4",
    name: "Phi-4",
    providerId: "microsoft",
    apiId: "microsoft/phi-4",
    license: "acik-agirlik",
    contextWindow: 16_384,
    pricing: null,
    parameters: 14,
    inputModalities: ["metin"],
    outputModalities: ["metin"],
    capabilities: ["akil-yurutme", "kod", "yerel-calisma", "ince-ayar"],
    summary:
      "MIT lisanslı 14 milyar parametreli metin modeli; kısıtlı donanımda akıl yürütme için tasarlandı.",
    description:
      "Phi-4, Microsoft'un yoğun (dense) çözücü tabanlı 14 milyar parametreli modelidir. Bellek ve işlem gücünün kısıtlı olduğu ortamlar, gecikmenin belirleyici olduğu senaryolar ve akıl yürütme ağırlıklı görevler için konumlandırılmıştır. MIT lisansıyla yayımlanmıştır.",
    strengths: [
      "MIT lisansı — ticari kullanımda kısıt yok",
      "14 milyar parametreyle mütevazı donanımda çalışır",
      "Boyutuna göre güçlü akıl yürütme",
    ],
    weaknesses: [
      "16 bin token bağlam",
      "Görsel girdi yok",
      "Barındırma ve işletme maliyeti size ait",
    ],
    useCases: [
      "Yerelde çalışan akıl yürütme yardımcıları",
      "Gecikmeye duyarlı gömülü uygulamalar",
      "Kuruma özel ince ayar tabanı",
    ],
    docsUrl: "https://azure.microsoft.com/en-us/products/phi/",
    source: PHI_SRC,
  },

  // -------------------------------------------------------------------- VNGRS
  {
    slug: "kumru-7b",
    name: "Kumru 7B",
    providerId: "vngrs",
    apiId: "vngrs-ai/Kumru-7B",
    license: "acik-agirlik",
    contextWindow: 8_192,
    parameters: 7.4,
    pricing: null,
    inputModalities: ["metin"],
    outputModalities: ["metin"],
    capabilities: ["ince-ayar", "yerel-calisma"],
    summary:
      "Sıfırdan Türkçe veriyle eğitilen ilk yerli büyük dil modeli; 16 GB VRAM'de çalışır.",
    description:
      "Kumru, VNGRS tarafından geliştirilen ve tamamen Türkçe veriyle sıfırdan eğitilen ilk büyük dil modelidir. 7,4 milyar parametreye sahiptir ve 500 GB temizlenmiş Türkçe veriyle 45 gün boyunca, 300 milyar token üzerinden ön eğitim almıştır. Mimarisi Mistral-v0.3 tabanlıdır. Türkçeye özel token'layıcısı sayesinde çok dilli modellere göre aynı Türkçe metni çok daha az token'la işler — bu, hem hız hem maliyet avantajı demektir. RTX 3090 veya RTX A4000 gibi 16 GB VRAM'li tek bir ekran kartında çalışabilir. Bilgi kesim tarihi Mart 2024'tür.",
    strengths: [
      "Türkçeye özel token'layıcı ile çok dilli modellerden belirgin daha verimli",
      "16 GB VRAM'li tek GPU'da çalışır — düşük donanım maliyeti",
      "Veri tamamen kurum içinde kalır, KVKK uyumu en kolay seçenek",
    ],
    weaknesses: [
      "8.192 token bağlam — yaklaşık 20 A4 sayfası, listedeki en dar pencere",
      "Bilgi kesim tarihi Mart 2024, güncel olaylardan habersiz",
      "Genel yetenek olarak uluslararası amiral gemilerin çok gerisinde",
    ],
    useCases: [
      "Türkçe kurumsal belge işleme ve özetleme",
      "Kurum içi SSS ve arama sistemleri",
      "Verinin yurt dışına çıkamayacağı kamu projeleri",
    ],
    docsUrl: "https://huggingface.co/vngrs-ai/Kumru-2B",
    source: KUMRU_SRC,
  },
  {
    slug: "kumru-2b",
    name: "Kumru 2B",
    providerId: "vngrs",
    apiId: "vngrs-ai/Kumru-2B",
    license: "acik-agirlik",
    contextWindow: 8_192,
    parameters: 2,
    pricing: null,
    inputModalities: ["metin"],
    outputModalities: ["metin"],
    capabilities: ["ince-ayar", "yerel-calisma"],
    summary:
      "Kumru'nun küçük açık kaynak sürümü; dizüstü bilgisayarda bile çalışabilecek kadar hafif.",
    description:
      "Kumru 2B, Kumru ailesinin Hugging Face üzerinden açık kaynak olarak yayımlanan küçük sürümüdür. Model boyutu dışında 7B sürümüyle aynı teknik özelliklere sahiptir: 8.192 token bağlam uzunluğu ve 300 milyar token ön eğitim. Ollama ve LM Studio üzerinden kişisel bilgisayarlarda kolayca çalıştırılabilir.",
    strengths: [
      "Çok düşük donanım gereksinimi, dizüstü bilgisayarda çalışır",
      "Ollama ve LM Studio ile kurulumu birkaç dakika",
      "Tamamen çevrimdışı ve ücretsiz kullanım",
    ],
    weaknesses: [
      "2 milyar parametre — yetenek olarak oldukça sınırlı",
      "8.192 token bağlam",
      "Karmaşık akıl yürütme ve kod görevlerine uygun değil",
    ],
    useCases: [
      "Yerel Türkçe metin işleme denemeleri",
      "Eğitim ve öğrenme amaçlı projeler",
      "Çevrimdışı çalışması gereken basit uygulamalar",
    ],
    docsUrl: "https://huggingface.co/vngrs-ai/Kumru-2B",
    source: KUMRU_SRC,
  },
];

export const modelMap = new Map(models.map((m) => [m.slug, m]));

export function getModel(slug: string): Model | undefined {
  return modelMap.get(slug);
}
