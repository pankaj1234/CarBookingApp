import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';
import {NavigationParams, CarType} from '../types';
import {useAppSelector, useAppDispatch} from '../store/hooks';
import {
  setSearchQuery,
  setCarTypeFilter,
  setTransmissionFilter,
  clearFilters,
} from '../store/slices/carsSlice';
import CarCard from '../components/cars/CarCard';
import {COLORS, SPACING, FONT_SIZES, BORDER_RADIUS} from '../constants';

type SearchScreenNavigationProp = StackNavigationProp<
  NavigationParams,
  'Search'
>;

const SearchScreen: React.FC = () => {
  const navigation = useNavigation<SearchScreenNavigationProp>();
  const dispatch = useAppDispatch();
  const {filteredCars, filters} = useAppSelector(state => state.cars);
  const [localSearchQuery, setLocalSearchQuery] = useState(
    filters.searchQuery,
  );

  const handleSearch = (text: string) => {
    setLocalSearchQuery(text);
    dispatch(setSearchQuery(text));
  };

  const handleCarPress = (carId: string) => {
    navigation.navigate('CarDetails', {carId});
  };

  const handleClearFilters = () => {
    setLocalSearchQuery('');
    dispatch(clearFilters());
  };

  const carTypes = Object.values(CarType);
  const transmissionTypes = ['Automatic', 'Manual'];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <View style={styles.searchBar}>
          <Icon name="search-outline" size={20} color={COLORS.gray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search cars, brands..."
            placeholderTextColor={COLORS.gray}
            value={localSearchQuery}
            onChangeText={handleSearch}
            autoFocus
          />
          {localSearchQuery.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <Icon name="close-circle" size={20} color={COLORS.gray} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.filtersContainer}>
        <View style={styles.filterSection}>
          <Text style={styles.filterTitle}>Car Type</Text>
          <View style={styles.filterChips}>
            <TouchableOpacity
              style={[
                styles.filterChip,
                !filters.carType && styles.filterChipActive,
              ]}
              onPress={() => dispatch(setCarTypeFilter(null))}>
              <Text
                style={[
                  styles.filterChipText,
                  !filters.carType && styles.filterChipTextActive,
                ]}>
                All
              </Text>
            </TouchableOpacity>
            {carTypes.map(type => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.filterChip,
                  filters.carType === type && styles.filterChipActive,
                ]}
                onPress={() => dispatch(setCarTypeFilter(type))}>
                <Text
                  style={[
                    styles.filterChipText,
                    filters.carType === type && styles.filterChipTextActive,
                  ]}>
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.filterSection}>
          <Text style={styles.filterTitle}>Transmission</Text>
          <View style={styles.filterChips}>
            <TouchableOpacity
              style={[
                styles.filterChip,
                !filters.transmission && styles.filterChipActive,
              ]}
              onPress={() => dispatch(setTransmissionFilter(null))}>
              <Text
                style={[
                  styles.filterChipText,
                  !filters.transmission && styles.filterChipTextActive,
                ]}>
                All
              </Text>
            </TouchableOpacity>
            {transmissionTypes.map(type => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.filterChip,
                  filters.transmission === type && styles.filterChipActive,
                ]}
                onPress={() => dispatch(setTransmissionFilter(type))}>
                <Text
                  style={[
                    styles.filterChipText,
                    filters.transmission === type && styles.filterChipTextActive,
                  ]}>
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {(filters.carType || filters.transmission || filters.searchQuery) && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearFilters}>
            <Text style={styles.clearButtonText}>Clear All Filters</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsText}>
          {filteredCars.length} {filteredCars.length === 1 ? 'result' : 'results'} found
        </Text>
      </View>

      <FlatList
        data={filteredCars}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <CarCard car={item} onPress={() => handleCarPress(item.id)} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="search-outline" size={64} color={COLORS.gray} />
            <Text style={styles.emptyText}>No cars found</Text>
            <Text style={styles.emptySubtext}>
              Try adjusting your filters
            </Text>
          </View>
        }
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
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    marginRight: SPACING.md,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.grayLight,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    gap: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    padding: 0,
  },
  filtersContainer: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  filterSection: {
    marginBottom: SPACING.md,
  },
  filterTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  filterChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  filterChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.grayLight,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  filterChipTextActive: {
    color: COLORS.white,
  },
  clearButton: {
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    marginTop: SPACING.sm,
  },
  clearButtonText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.primary,
  },
  resultsHeader: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  resultsText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxl,
  },
  emptyText: {
    marginTop: SPACING.md,
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  emptySubtext: {
    marginTop: SPACING.sm,
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
});

export default SearchScreen;
