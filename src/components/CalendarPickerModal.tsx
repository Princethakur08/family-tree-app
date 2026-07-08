import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSelectDate: (dateStr: string) => void;
  selectedDate?: string;
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const CalendarPickerModal = ({ visible, onClose, onSelectDate, selectedDate }: Props) => {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [showMonthPicker, setShowMonthPicker] = useState(false);

  useEffect(() => {
    if (selectedDate && /^\d{4}-\d{1,2}-\d{1,2}$/.test(selectedDate)) {
      const parts = selectedDate.split('-');
      const y = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10) - 1;
      if (!isNaN(y) && !isNaN(m)) {
        setCurrentYear(y);
        setCurrentMonth(m);
      }
    }
  }, [selectedDate, visible]);

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  const handleSelectDay = (day: number) => {
    const formattedMonth = String(currentMonth + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    onSelectDate(`${currentYear}-${formattedMonth}-${formattedDay}`);
    onClose();
  };

  // Generate days array (with padding)
  const daysArray: (number | null)[] = [];
  for (let i = 0; i < firstDayIndex; i++) {
    daysArray.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    daysArray.push(i);
  }

  // Generate years list (e.g. 1920 to current year)
  const startYear = 1920;
  const endYear = new Date().getFullYear() + 5;
  const years: number[] = [];
  for (let y = endYear; y >= startYear; y--) {
    years.push(y);
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.modalCard}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => { setShowMonthPicker(prev => !prev); setShowYearPicker(false); }} style={styles.headerBtn}>
              <Text style={styles.headerText}>{MONTHS[currentMonth]}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { setShowYearPicker(prev => !prev); setShowMonthPicker(false); }} style={styles.headerBtn}>
              <Text style={styles.headerText}> {currentYear}</Text>
            </TouchableOpacity>
          </View>

          {showYearPicker ? (
            /* Year Grid Selector */
            <ScrollView contentContainerStyle={styles.yearGrid} style={{ maxHeight: 220 }}>
              {years.map(y => (
                <TouchableOpacity
                  key={y}
                  style={[styles.yearItem, y === currentYear && styles.selectedItem]}
                  onPress={() => {
                    setCurrentYear(y);
                    setShowYearPicker(false);
                  }}
                >
                  <Text style={[styles.yearText, y === currentYear && styles.selectedItemText]}>{y}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : showMonthPicker ? (
            /* Month List Selector */
            <ScrollView contentContainerStyle={styles.monthGrid} style={{ maxHeight: 220 }}>
              {MONTHS.map((m, idx) => (
                <TouchableOpacity
                  key={m}
                  style={[styles.monthItem, idx === currentMonth && styles.selectedItem]}
                  onPress={() => {
                    setCurrentMonth(idx);
                    setShowMonthPicker(false);
                  }}
                >
                  <Text style={[styles.monthText, idx === currentMonth && styles.selectedItemText]}>{m}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : (
            /* Standard Calendar View */
            <>
              {/* Controls */}
              <View style={styles.controlsRow}>
                <TouchableOpacity onPress={handlePrevMonth} style={styles.controlBtn}>
                  <Text style={styles.controlBtnText}>◀</Text>
                </TouchableOpacity>
                <Text style={styles.monthYearTitle}>{MONTHS[currentMonth]} {currentYear}</Text>
                <TouchableOpacity onPress={handleNextMonth} style={styles.controlBtn}>
                  <Text style={styles.controlBtnText}>▶</Text>
                </TouchableOpacity>
              </View>

              {/* Weekday labels */}
              <View style={styles.weekdaysRow}>
                {WEEKDAYS.map(w => (
                  <Text key={w} style={styles.weekdayLabel}>{w}</Text>
                ))}
              </View>

              {/* Days Grid */}
              <View style={styles.daysGrid}>
                {daysArray.map((day, idx) => {
                  const isSelected = selectedDate === `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  return (
                    <TouchableOpacity
                      key={idx}
                      disabled={day === null}
                      style={[
                        styles.dayCell,
                        day === null && styles.emptyCell,
                        isSelected && styles.selectedDayCell
                      ]}
                      onPress={() => day !== null && handleSelectDay(day)}
                    >
                      <Text style={[styles.dayText, isSelected && styles.selectedDayText]}>
                        {day !== null ? day : ''}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </>
          )}

          {/* Close / Action Row */}
          <View style={styles.actionRow}>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Text style={styles.closeBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CalendarPickerModal;

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    width: 290,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  headerBtn: {
    padding: 4,
  },
  headerText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0284C7',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  controlBtn: {
    padding: 6,
  },
  controlBtnText: {
    fontSize: 14,
    color: '#0284C7',
    fontWeight: 'bold',
  },
  monthYearTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E3A8A',
  },
  weekdaysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  weekdayLabel: {
    width: 32,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: '#94A3B8',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  dayCell: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 2.5,
    borderRadius: 16,
  },
  emptyCell: {
    backgroundColor: 'transparent',
  },
  selectedDayCell: {
    backgroundColor: '#0284C7',
  },
  dayText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0F172A',
  },
  selectedDayText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  yearGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  yearItem: {
    width: '30%',
    paddingVertical: 8,
    alignItems: 'center',
    marginBottom: 6,
    borderRadius: 8,
  },
  yearText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  monthItem: {
    width: '45%',
    paddingVertical: 8,
    alignItems: 'center',
    marginBottom: 6,
    borderRadius: 8,
  },
  monthText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
  },
  selectedItem: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#3B82F6',
  },
  selectedItemText: {
    color: '#0284C7',
    fontWeight: '700',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  closeBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  closeBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#EF4444',
  },
});
