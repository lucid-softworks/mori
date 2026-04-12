import WidgetKit
import SwiftUI

struct MoriEntry: TimelineEntry {
    let date: Date
    let weeksLived: Int
    let totalWeeks: Int
}

struct MoriProvider: TimelineProvider {
    let appGroupID = "group.works.lucidsoft.mori"

    func placeholder(in context: Context) -> MoriEntry {
        MoriEntry(date: Date(), weeksLived: 1560, totalWeeks: 4160)
    }

    func getSnapshot(in context: Context, completion: @escaping (MoriEntry) -> ()) {
        completion(makeEntry())
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<MoriEntry>) -> ()) {
        let entry = makeEntry()
        let nextUpdate = Calendar.current.date(byAdding: .hour, value: 6, to: Date())!
        let timeline = Timeline(entries: [entry], policy: .after(nextUpdate))
        completion(timeline)
    }

    private func makeEntry() -> MoriEntry {
        let defaults = UserDefaults(suiteName: appGroupID)
        let lifeExpectancy = defaults?.integer(forKey: "lifeExpectancy") ?? 80
        let totalWeeks = lifeExpectancy * 52

        var weeksLived = totalWeeks / 3 // default

        if let birthTimestamp = defaults?.double(forKey: "birthDate"), birthTimestamp > 0 {
            let birthDate = Date(timeIntervalSince1970: birthTimestamp)
            let now = Date()
            let components = Calendar.current.dateComponents([.weekOfYear], from: birthDate, to: now)
            weeksLived = max(0, min(components.weekOfYear ?? 0, totalWeeks))
        }

        return MoriEntry(date: Date(), weeksLived: weeksLived, totalWeeks: totalWeeks)
    }
}

struct MoriDotGrid: View {
    let weeksLived: Int
    let totalWeeks: Int
    let family: WidgetFamily

    private var dotSize: CGFloat {
        switch family {
        case .systemSmall: return 1.5
        case .systemMedium: return 1.5
        case .systemLarge: return 2.0
        case .systemExtraLarge: return 2.5
        default: return 1.5
        }
    }

    private var spacing: CGFloat {
        switch family {
        case .systemSmall: return 0.8
        case .systemMedium: return 0.8
        case .systemLarge: return 1.0
        case .systemExtraLarge: return 1.2
        default: return 0.8
        }
    }

    private var columns: Int {
        return 52 // one column per week of the year
    }

    private var maxRows: Int {
        switch family {
        case .systemSmall: return 52
        case .systemMedium: return 40
        case .systemLarge: return 80
        case .systemExtraLarge: return 80
        default: return 52
        }
    }

    var body: some View {
        Canvas { context, size in
            let totalDotSpace = dotSize + spacing
            let availableCols = min(columns, Int(size.width / totalDotSpace))
            let availableRows = min(maxRows, Int(size.height / totalDotSpace))
            let visibleDots = availableCols * availableRows

            let totalW = CGFloat(availableCols) * totalDotSpace - spacing
            let totalH = CGFloat(availableRows) * totalDotSpace - spacing
            let offsetX = (size.width - totalW) / 2
            let offsetY = (size.height - totalH) / 2

            // Sample dots evenly across the full life
            for row in 0..<availableRows {
                for col in 0..<availableCols {
                    let dotIndex = row * availableCols + col
                    // Map this visible dot to actual week index
                    let weekIndex = Int(Double(dotIndex) / Double(visibleDots) * Double(totalWeeks))

                    let x = offsetX + CGFloat(col) * totalDotSpace + dotSize / 2
                    let y = offsetY + CGFloat(row) * totalDotSpace + dotSize / 2

                    let rect = CGRect(x: x - dotSize / 2, y: y - dotSize / 2, width: dotSize, height: dotSize)
                    let path = Circle().path(in: rect)

                    if weekIndex < weeksLived {
                        context.fill(path, with: .color(.white.opacity(0.85)))
                    } else {
                        context.fill(path, with: .color(.white.opacity(0.12)))
                    }
                }
            }
        }
    }
}

struct MoriWidgetView: View {
    @Environment(\.widgetFamily) var family
    var entry: MoriProvider.Entry

    private var weeksRemaining: Int {
        max(0, entry.totalWeeks - entry.weeksLived)
    }

    private var yearsRemaining: Double {
        Double(weeksRemaining) / 52.0
    }

    var body: some View {
        ZStack {
            MoriDotGrid(weeksLived: entry.weeksLived, totalWeeks: entry.totalWeeks, family: family)

            if family != .systemSmall {
                VStack {
                    Spacer()
                    HStack {
                        Spacer()
                        Text("\(weeksRemaining)w")
                            .font(.system(size: 10, weight: .medium, design: .monospaced))
                            .foregroundColor(.white.opacity(0.5))
                            .padding(.trailing, 4)
                            .padding(.bottom, 2)
                    }
                }
            }
        }
    }
}

struct MoriWidget: Widget {
    let kind: String = "MoriWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: MoriProvider()) { entry in
            MoriWidgetView(entry: entry)
                .containerBackground(Color(red: 0.04, green: 0.04, blue: 0.04), for: .widget)
        }
        .configurationDisplayName("Memento Mori")
        .description("Weeks of your life, visualized.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge])
    }
}

#Preview(as: .systemSmall) {
    MoriWidget()
} timeline: {
    MoriEntry(date: .now, weeksLived: 1560, totalWeeks: 4160)
}

#Preview(as: .systemMedium) {
    MoriWidget()
} timeline: {
    MoriEntry(date: .now, weeksLived: 1560, totalWeeks: 4160)
}

#Preview(as: .systemLarge) {
    MoriWidget()
} timeline: {
    MoriEntry(date: .now, weeksLived: 1560, totalWeeks: 4160)
}
