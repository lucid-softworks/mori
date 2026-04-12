import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Platform,
  Pressable,
  TextInput,
  ScrollView,
  SafeAreaView,
  useWindowDimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { Canvas, Circle, vec } from "@shopify/react-native-skia";

let ExtensionStorage: any = null;
try {
  ExtensionStorage =
    require("@bacons/apple-targets").ExtensionStorage;
} catch {}

const APP_GROUP = "group.works.lucidsoft.mori";
const TOTAL_LIFE_YEARS = 80;
const TOTAL_WEEKS = TOTAL_LIFE_YEARS * 52;
const COLS = 52;

function getWeeksLived(birthDate: Date): number {
  const now = new Date();
  const diff = now.getTime() - birthDate.getTime();
  return Math.max(0, Math.floor(diff / (7 * 24 * 60 * 60 * 1000)));
}

const LIVED_COLOR = "rgba(255, 255, 255, 0.8)";
const REMAINING_COLOR = "rgba(255, 255, 255, 0.08)";

function DotGrid({
  weeksLived,
  totalWeeks,
  dotSize,
}: {
  weeksLived: number;
  totalWeeks: number;
  dotSize: number;
}) {
  const rows = Math.ceil(totalWeeks / COLS);
  const radius = (dotSize - 1) / 2;
  const canvasWidth = COLS * dotSize;
  const canvasHeight = rows * dotSize;

  const dots = useMemo(() => {
    const elements = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < COLS; col++) {
        const week = row * COLS + col;
        if (week >= totalWeeks) break;
        const cx = col * dotSize + radius + 0.5;
        const cy = row * dotSize + radius + 0.5;
        elements.push(
          <Circle
            key={week}
            cx={cx}
            cy={cy}
            r={radius}
            color={week < weeksLived ? LIVED_COLOR : REMAINING_COLOR}
          />
        );
      }
    }
    return elements;
  }, [weeksLived, totalWeeks, dotSize, rows, radius]);

  return (
    <Canvas style={{ width: canvasWidth, height: canvasHeight }}>
      {dots}
    </Canvas>
  );
}

function AppContent() {
  const [birthDate, setBirthDate] = useState<Date | null>(null);
  const [showSetup, setShowSetup] = useState(false);
  const [yearInput, setYearInput] = useState("");
  const [monthInput, setMonthInput] = useState("");
  const [dayInput, setDayInput] = useState("");
  const [loading, setLoading] = useState(true);
  const monthRef = useRef<TextInput>(null);
  const dayRef = useRef<TextInput>(null);
  const { width } = useWindowDimensions();
  const dotSize = Math.floor((width - 48) / COLS);

  useEffect(() => {
    AsyncStorage.getItem("birthDate")
      .then((val) => {
        if (val) {
          setBirthDate(new Date(parseInt(val)));
        } else {
          setShowSetup(true);
        }
      })
      .catch(() => {
        setShowSetup(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const saveBirthDate = useCallback(() => {
    const y = parseInt(yearInput);
    const m = parseInt(monthInput);
    const d = parseInt(dayInput);
    if (!y || !m || !d || y < 1900 || y > new Date().getFullYear() || m < 1 || m > 12 || d < 1 || d > 31)
      return;

    const date = new Date(y, m - 1, d);
    const timestamp = date.getTime();
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setBirthDate(date);
    setShowSetup(false);
    AsyncStorage.setItem("birthDate", timestamp.toString());

    if (ExtensionStorage && Platform.OS === "ios") {
      const storage = new ExtensionStorage(APP_GROUP);
      storage.set("birthDate", Math.floor(timestamp / 1000));
      storage.set("lifeExpectancy", TOTAL_LIFE_YEARS);
      ExtensionStorage.reloadWidget("MoriWidget");
    }
  }, [yearInput, monthInput, dayInput]);

  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
      </View>
    );
  }

  if (showSetup || !birthDate) {
    return (
      <View style={styles.container}>
        <StatusBar style="light" />
        <Text style={styles.title} accessibilityRole="header">memento mori</Text>
        <Text style={styles.subtitle} accessibilityRole="header">remember, you will die.</Text>
        <Text style={styles.prompt}>enter your birth date</Text>
        <View style={styles.dateInputRow}>
          <TextInput
            style={styles.dateInput}
            placeholder="YYYY"
            placeholderTextColor="#333"
            keyboardType="number-pad"
            maxLength={4}
            value={yearInput}
            onChangeText={(t) => {
              setYearInput(t);
              if (t.length === 4) monthRef.current?.focus();
            }}
            returnKeyType="next"
            accessibilityLabel="Birth year"
          />
          <Text style={styles.dateSeparator} importantForAccessibility="no">/</Text>
          <TextInput
            ref={monthRef}
            style={[styles.dateInput, styles.dateInputSmall]}
            placeholder="MM"
            placeholderTextColor="#333"
            keyboardType="number-pad"
            maxLength={2}
            value={monthInput}
            onChangeText={(t) => {
              setMonthInput(t);
              if (t.length === 2) dayRef.current?.focus();
            }}
            returnKeyType="next"
            accessibilityLabel="Birth month"
          />
          <Text style={styles.dateSeparator} importantForAccessibility="no">/</Text>
          <TextInput
            ref={dayRef}
            style={[styles.dateInput, styles.dateInputSmall]}
            placeholder="DD"
            placeholderTextColor="#333"
            keyboardType="number-pad"
            maxLength={2}
            value={dayInput}
            onChangeText={setDayInput}
            returnKeyType="done"
            onSubmitEditing={saveBirthDate}
            accessibilityLabel="Birth day"
          />
        </View>
        <Pressable
          style={styles.button}
          onPress={saveBirthDate}
          accessibilityRole="button"
          accessibilityHint="Saves your birth date and shows your life grid"
        >
          <Text style={styles.buttonText}>begin</Text>
        </Pressable>
      </View>
    );
  }

  const weeksLived = getWeeksLived(birthDate);
  const weeksRemaining = Math.max(0, TOTAL_WEEKS - weeksLived);
  const percentLived = ((weeksLived / TOTAL_WEEKS) * 100).toFixed(1);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title} accessibilityRole="header">memento mori</Text>
          <Text
            style={styles.stats}
            accessibilityRole="text"
            accessibilityLabel={`${weeksLived.toLocaleString()} weeks lived, ${weeksRemaining.toLocaleString()} remaining`}
          >
            {weeksLived.toLocaleString()} weeks lived{" "}
            <Text style={styles.statsLight}>
              / {weeksRemaining.toLocaleString()} remaining
            </Text>
          </Text>
          <Text style={styles.percent}>{percentLived}%</Text>
        </View>
        <View
          style={styles.grid}
          accessible={true}
          accessibilityLabel={`Life grid. ${weeksLived.toLocaleString()} weeks lived out of ${TOTAL_WEEKS.toLocaleString()}. ${percentLived} percent complete.`}
          importantForAccessibility="yes"
        >
          <DotGrid weeksLived={weeksLived} totalWeeks={TOTAL_WEEKS} dotSize={dotSize} />
        </View>
        <View style={styles.legend} importantForAccessibility="no" accessible={false}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, styles.dotLived]} />
            <Text style={styles.legendText}>lived</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, styles.dotRemaining]} />
            <Text style={styles.legendText}>remaining</Text>
          </View>
        </View>
        <Pressable
          style={styles.resetButton}
          onPress={() => {
            setBirthDate(null);
            setShowSetup(true);
            setYearInput("");
            setMonthInput("");
            setDayInput("");
          }}
          accessibilityRole="button"
          accessibilityHint="Returns to the birth date entry screen"
        >
          <Text style={styles.resetText}>change birth date</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return <AppContent />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
    alignItems: "center",
    justifyContent: "center",
  },
  scrollContent: {
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "300",
    color: "#e8e8e8",
    letterSpacing: 4,
    textTransform: "lowercase",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    letterSpacing: 2,
    marginBottom: 40,
  },
  prompt: {
    fontSize: 14,
    color: "#666",
    letterSpacing: 1,
    marginBottom: 24,
  },
  stats: {
    fontSize: 13,
    color: "#888",
    letterSpacing: 1,
  },
  statsLight: {
    color: "#444",
  },
  percent: {
    fontSize: 11,
    color: "#555",
    marginTop: 4,
    fontVariant: ["tabular-nums"],
  },
  grid: {
    paddingHorizontal: 24,
  },
  dotLived: {
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  dotRemaining: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  legend: {
    flexDirection: "row",
    gap: 20,
    marginTop: 20,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  legendText: {
    fontSize: 11,
    color: "#555",
    letterSpacing: 1,
  },
  dateInputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 32,
  },
  dateInput: {
    width: 80,
    height: 48,
    borderWidth: 1,
    borderColor: "#222",
    borderRadius: 8,
    color: "#e8e8e8",
    fontSize: 18,
    textAlign: "center",
    fontVariant: ["tabular-nums"],
  },
  dateInputSmall: {
    width: 56,
  },
  dateSeparator: {
    color: "#333",
    fontSize: 20,
  },
  button: {
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
  },
  buttonText: {
    color: "#e8e8e8",
    fontSize: 14,
    letterSpacing: 3,
  },
  resetButton: {
    marginTop: 20,
    padding: 12,
  },
  resetText: {
    color: "#333",
    fontSize: 11,
    letterSpacing: 1,
  },
});
