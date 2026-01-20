import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';
import DatePicker from 'react-native-date-picker';
import {NavigationParams, Booking, BookingStatus} from '../types';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {addBooking} from '../store/slices/bookingsSlice';
import {updateCarAvailability} from '../store/slices/carsSlice';
import Button from '../components/common/Button';
import {formatPrice, formatDate, calculateDays, generateId} from '../utils';
import {
  COLORS,
  SPACING,
  FONT_SIZES,
  BORDER_RADIUS,
  SHADOW,
} from '../constants';

type BookCarScreenRouteProp = RouteProp<NavigationParams, 'BookCar'>;
type BookCarScreenNavigationProp = StackNavigationProp<
  NavigationParams,
  'BookCar'
>;

const BookCarScreen: React.FC = () => {
  const navigation = useNavigation<BookCarScreenNavigationProp>();
  const route = useRoute<BookCarScreenRouteProp>();
  const {car} = route.params;
  const dispatch = useAppDispatch();
  const user = useAppSelector(state => state.user.user);

  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(
    new Date(Date.now() + 24 * 60 * 60 * 1000),
  );
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [pickupLocation, setPickupLocation] = useState(car.location);

  const totalDays = calculateDays(startDate, endDate);
  const totalPrice = totalDays * car.pricePerDay;

  const handleConfirmBooking = () => {
    if (!user) {
      Alert.alert('Error', 'Please login to continue');
      return;
    }

    if (totalDays <= 0) {
      Alert.alert('Error', 'Please select valid dates');
      return;
    }

    const booking: Booking = {
      id: generateId(),
      carId: car.id,
      car: car,
      userId: user.id,
      startDate,
      endDate,
      totalDays,
      totalPrice,
      status: BookingStatus.PENDING,
      pickupLocation,
      dropoffLocation: pickupLocation,
      createdAt: new Date(),
    };

    dispatch(addBooking(booking));
    dispatch(updateCarAvailability({carId: car.id, available: false}));

    navigation.navigate('BookingConfirmation', {booking});
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Car</Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.carInfo}>
          <Text style={styles.carName}>{car.name}</Text>
          <Text style={styles.carType}>{car.type}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Booking Details</Text>

          <View style={styles.dateContainer}>
            <View style={styles.dateSection}>
              <Text style={styles.dateLabel}>Start Date</Text>
              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => setShowStartDatePicker(true)}>
                <Icon name="calendar-outline" size={20} color={COLORS.primary} />
                <Text style={styles.dateText}>{formatDate(startDate)}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.dateSection}>
              <Text style={styles.dateLabel}>End Date</Text>
              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => setShowEndDatePicker(true)}>
                <Icon name="calendar-outline" size={20} color={COLORS.primary} />
                <Text style={styles.dateText}>{formatDate(endDate)}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.locationContainer}>
            <Text style={styles.dateLabel}>Pickup Location</Text>
            <View style={styles.locationButton}>
              <Icon name="location-outline" size={20} color={COLORS.primary} />
              <Text style={styles.locationText}>{pickupLocation}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price Summary</Text>
          <View style={styles.priceCard}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Price per day</Text>
              <Text style={styles.priceValue}>
                {formatPrice(car.pricePerDay)}
              </Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Number of days</Text>
              <Text style={styles.priceValue}>{totalDays}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.priceRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalValue}>{formatPrice(totalPrice)}</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Terms & Conditions</Text>
          <View style={styles.termsCard}>
            <View style={styles.termItem}>
              <Icon
                name="checkmark-circle"
                size={20}
                color={COLORS.success}
              />
              <Text style={styles.termText}>
                Full payment required at booking
              </Text>
            </View>
            <View style={styles.termItem}>
              <Icon
                name="checkmark-circle"
                size={20}
                color={COLORS.success}
              />
              <Text style={styles.termText}>
                Free cancellation up to 24 hours before pickup
              </Text>
            </View>
            <View style={styles.termItem}>
              <Icon
                name="checkmark-circle"
                size={20}
                color={COLORS.success}
              />
              <Text style={styles.termText}>
                Valid driver's license required
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerPrice}>
          <Text style={styles.footerPriceLabel}>Total</Text>
          <Text style={styles.footerPriceValue}>
            {formatPrice(totalPrice)}
          </Text>
        </View>
        <Button
          title="Confirm Booking"
          onPress={handleConfirmBooking}
          style={styles.bookButton}
        />
      </View>

      <DatePicker
        modal
        open={showStartDatePicker}
        date={startDate}
        mode="date"
        minimumDate={new Date()}
        onConfirm={date => {
          setShowStartDatePicker(false);
          setStartDate(date);
          if (date >= endDate) {
            setEndDate(new Date(date.getTime() + 24 * 60 * 60 * 1000));
          }
        }}
        onCancel={() => setShowStartDatePicker(false)}
      />

      <DatePicker
        modal
        open={showEndDatePicker}
        date={endDate}
        mode="date"
        minimumDate={startDate}
        onConfirm={date => {
          setShowEndDatePicker(false);
          setEndDate(date);
        }}
        onCancel={() => setShowEndDatePicker(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
  },
  content: {
    flex: 1,
  },
  carInfo: {
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
  },
  carName: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  carType: {
    fontSize: FONT_SIZES.md,
    color: COLORS.white,
    opacity: 0.9,
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  dateContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  dateSection: {
    flex: 1,
  },
  dateLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
    ...SHADOW.small,
  },
  dateText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    fontWeight: '600',
  },
  locationContainer: {
    marginTop: SPACING.md,
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
    ...SHADOW.small,
  },
  locationText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    fontWeight: '600',
  },
  priceCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOW.small,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  priceLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  priceValue: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  totalLabel: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  totalValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  termsCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOW.small,
  },
  termItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  termText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    ...SHADOW.medium,
  },
  footerPrice: {
    flex: 1,
  },
  footerPriceLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  footerPriceValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  bookButton: {
    flex: 1,
  },
});

export default BookCarScreen;
