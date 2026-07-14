import re

# page: (description, keywords)
pages = {
    "index.html": (
        "Trucking With PHP offers full-service truck dispatch for owner-operators and small fleets — load booking, rate negotiation, invoicing, and 24/7 support for dry van, reefer, flatbed, hotshot, box truck, step deck, and power only carriers.",
        "truck dispatch service, dispatching company for owner operators, freight dispatch, trucking dispatch company, load booking service, truck dispatcher near me, owner operator dispatch service, fleet dispatch services"
    ),
    "about.html": (
        "Learn about Trucking With PHP, a dispatch company built to help owner-operators and small trucking fleets book better loads, negotiate higher rates, and run a more profitable trucking business.",
        "about trucking with php, truck dispatch company, trucking dispatch team, owner operator support company"
    ),
    "blog.html": (
        "Trucking industry news, dispatch tips, load board strategies, and advice for owner-operators and small fleet carriers from Trucking With PHP.",
        "trucking blog, freight dispatch tips, trucking industry news, owner operator advice, load board strategy"
    ),
    "careers.html": (
        "Join the Trucking With PHP team. Explore open dispatcher and support roles helping owner-operators and small carriers grow their trucking business.",
        "trucking dispatch jobs, dispatcher careers, freight dispatch jobs, trucking company careers"
    ),
    "carrier-packet.html": (
        "Complete your carrier packet with Trucking With PHP — the required onboarding paperwork, authority, and compliance documents to start getting dispatched loads.",
        "carrier packet, carrier onboarding, trucking authority setup, MC number setup, carrier setup packet"
    ),
    "faq.html": (
        "Frequently asked questions about Trucking With PHP dispatch services, pricing, load booking, invoicing, and how our truck dispatch service works for owner-operators.",
        "trucking dispatch FAQ, dispatch service questions, how does truck dispatching work"
    ),
    "fleet-box-truck.html": (
        "Box truck dispatch services for owner-operators and small fleets. We book high-paying box truck loads, negotiate rates, and handle paperwork so you can focus on driving.",
        "box truck dispatch, box truck dispatcher, box truck loads, box truck owner operator dispatch"
    ),
    "fleet-dry-van.html": (
        "Dry van dispatch services for owner-operators. We find and book consistent, high-paying dry van freight and negotiate rates on your behalf.",
        "dry van dispatch, dry van dispatcher, dry van loads, dry van owner operator dispatch service"
    ),
    "fleet-flatbed.html": (
        "Flatbed dispatch services for owner-operators and small fleets — we source and book flatbed freight, negotiate top rates, and manage load paperwork.",
        "flatbed dispatch, flatbed dispatcher, flatbed loads, flatbed owner operator dispatch service"
    ),
    "fleet-hotshot.html": (
        "Hotshot dispatch services for owner-operators running hotshot trailers. We book consistent hotshot freight and negotiate the best rates.",
        "hotshot dispatch, hotshot dispatcher, hotshot loads, hotshot trucking dispatch service"
    ),
    "fleet-power-only.html": (
        "Power only dispatch services for owner-operators. We book power only freight, negotiate rates, and handle the paperwork for trailer-pool carriers.",
        "power only dispatch, power only loads, power only dispatcher, power only trucking dispatch"
    ),
    "fleet-reefer.html": (
        "Refrigerated (reefer) dispatch services for owner-operators and small fleets — booking reefer freight, negotiating rates, and managing temperature-sensitive load paperwork.",
        "reefer dispatch, refrigerated dispatch, reefer loads, reefer owner operator dispatch service"
    ),
    "fleet-step-deck.html": (
        "Step deck dispatch services for owner-operators hauling oversized and specialized freight. We book step deck loads and negotiate top rates.",
        "step deck dispatch, step deck dispatcher, step deck loads, step deck owner operator dispatch"
    ),
    "load-board-guide.html": (
        "A practical guide to using load boards effectively — how owner-operators and dispatchers find, vet, and book the best-paying freight loads.",
        "load board guide, how to use load boards, best load boards for owner operators, freight load boards"
    ),
    "privacy-policy.html": (
        "Privacy policy for Trucking With PHP, explaining how we collect, use, and protect your information.",
        "trucking with php privacy policy"
    ),
    "rate-calculator.html": (
        "Use our free trucking rate calculator to estimate fair rates per mile and total load pay before you book your next freight.",
        "trucking rate calculator, rate per mile calculator, freight rate calculator, truck load rate calculator"
    ),
    "service-broker-setup.html": (
        "Broker setup and compliance services for owner-operators — we help you get set up with reputable freight brokers and stay compliant.",
        "broker setup for trucking, broker compliance, freight broker setup, carrier broker packet setup"
    ),
    "service-driver-support.html": (
        "24/7 driver support from Trucking With PHP. Get help any time you're on the road with load issues, detours, breakdowns, or paperwork questions.",
        "24/7 truck driver support, trucking dispatch support, owner operator driver support"
    ),
    "service-invoicing.html": (
        "Invoicing and factoring support for owner-operators — we help you invoice brokers correctly and connect with factoring companies for faster pay.",
        "trucking invoicing service, freight factoring, owner operator invoicing, factoring company for truckers"
    ),
    "service-load-booking.html": (
        "Load booking and rate negotiation services — Trucking With PHP finds and books the best-paying freight for your truck and negotiates rates on your behalf.",
        "load booking service, freight rate negotiation, truck dispatch load booking, owner operator load booking"
    ),
    "service-rate-confirmation.html": (
        "Rate confirmation handling services for owner-operators — we review, verify, and manage rate confirmations before you haul a load.",
        "rate confirmation service, trucking rate con, freight rate confirmation review"
    ),
    "service-route-optimization.html": (
        "Route optimization services for owner-operators and fleets — we plan efficient routes to save fuel, time, and maximize miles per week.",
        "truck route optimization, trucking route planning, fuel efficient truck routes"
    ),
    "terms-of-service.html": (
        "Terms of service for Trucking With PHP dispatch services.",
        "trucking with php terms of service"
    ),
}

BASE_URL = "https://truckingwithphp.com/"

for fname, (desc, keywords) in pages.items():
    with open(fname, "r", encoding="utf-8") as f:
        content = f.read()

    if 'name="description"' in content:
        print(f"SKIP (already has description): {fname}")
        continue

    title_match = re.search(r"<title>(.*?)</title>", content)
    title = title_match.group(1) if title_match else fname

    canonical = BASE_URL + ("" if fname == "index.html" else fname)

    meta_block = f'''<title>{title}</title>
    <meta name="description" content="{desc}">
    <meta name="keywords" content="{keywords}">
    <link rel="canonical" href="{canonical}">
    <meta property="og:title" content="{title}">
    <meta property="og:description" content="{desc}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="{canonical}">'''

    new_content = content.replace(f"<title>{title}</title>", meta_block, 1)

    with open(fname, "w", encoding="utf-8") as f:
        f.write(new_content)

    print(f"UPDATED: {fname}")
