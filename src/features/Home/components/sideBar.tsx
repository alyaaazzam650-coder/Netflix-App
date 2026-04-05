import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  TouchableWithoutFeedback,
} from 'react-native';
import { useWishlist } from '../../Context/wishlistContext';

interface SidebarProps {
  isOpen: boolean;
  activePage: 'Home' | 'Wishlist';
  onNavigate: (page: 'Home' | 'Wishlist') => void;
  onClose: () => void;
}

interface NavItemProps {
  icon: string;
  label: string;
  badge?: number;
  isActive: boolean;
  disabled?: boolean;
  onPress: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, badge, isActive, disabled = false, onPress }) => (
  <TouchableOpacity
    style={[styles.navItem, isActive && styles.navItemActive, disabled && styles.navItemDisabled]}
    onPress={onPress}
    disabled={disabled}
    activeOpacity={0.7}
  >
    <Text style={styles.navIcon}>{icon}</Text>
    <Text style={[styles.navLabel, isActive && styles.navLabelActive]}>{label}</Text>
    {badge !== undefined && badge > 0 && (
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{badge}</Text>
      </View>
    )}
  </TouchableOpacity>
);

const Sidebar: React.FC<SidebarProps> = ({ isOpen, activePage, onNavigate, onClose }) => {
  const { wishlist } = useWishlist();

  if (!isOpen) return null;

  return (
    <View style={styles.overlay}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <View style={styles.drawer}>
        <View style={styles.header}>
          <Text style={styles.brand}>STREAMAPP</Text>
          <Text style={styles.brandSub}>CINEMA · SERIES · MORE</Text>
        </View>

        <View style={styles.nav}>
          <NavItem icon="🏠" label="Home" isActive={activePage === 'Home'} onPress={() => onNavigate('Home')} />
          <NavItem icon="❤️" label="Wishlist" badge={wishlist.length} isActive={activePage === 'Wishlist'} onPress={() => onNavigate('Wishlist')} />

          <View style={styles.divider} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>v1.0 · StreamApp</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100, flexDirection: 'row',
  },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  drawer: {
    position: 'absolute', left: 0, top: 0, bottom: 0, width: 260,
    backgroundColor: '#0d0d1c', borderRightWidth: 1, borderRightColor: 'rgba(255,255,255,0.06)',
  },
  header: {
    paddingHorizontal: 22, paddingTop: 52, paddingBottom: 20,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  brand: { fontSize: 26, fontWeight: '900', color: '#e50914', letterSpacing: 4 },
  brandSub: { fontSize: 10, color: '#666680', letterSpacing: 2, marginTop: 4 },
  nav: { flex: 1, paddingTop: 16 },
  navItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 22, paddingVertical: 15,
    borderLeftWidth: 3, borderLeftColor: 'transparent', gap: 14,
  },
  navItemActive: { backgroundColor: 'rgba(229,9,20,0.1)', borderLeftColor: '#e50914' },
  navItemDisabled: { opacity: 0.35 },
  navIcon: { fontSize: 19, width: 24, textAlign: 'center' },
  navLabel: { flex: 1, fontSize: 14, fontWeight: '500', color: '#666680' },
  navLabelActive: { color: '#f0f0f5' },
  badge: {
    backgroundColor: '#e50914', borderRadius: 10,
    paddingHorizontal: 7, paddingVertical: 2, minWidth: 20, alignItems: 'center',
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  divider: {
    height: 1, backgroundColor: 'rgba(255,255,255,0.06)',
    marginVertical: 8, marginHorizontal: 22,
  },
  footer: { padding: 22, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)' },
  footerText: { fontSize: 11, color: '#666680', letterSpacing: 1 },
});

export default Sidebar;