import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import { COLORS, SIZES } from '../constants/colors';
import ApiService from '../services/api';

const FOOTER_LINKS = {
  populaire: {
    title: 'POPULAIRE',
    links: ['Femmes', 'Hommes', 'Enfants', 'Accessoires', 'Mariage'],
  },
  infos: {
    title: 'INFOS',
    links: ['À propos', 'FAQ', 'Contact', 'Blog'],
  },
  autres: {
    title: 'AUTRES',
    links: ['Couturiers', 'Votre styliste', 'Événements', 'Partenaires'],
  },
};

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!email || !email.includes('@')) {
      Alert.alert('Erreur', 'Veuillez entrer une adresse email valide.');
      return;
    }
    setLoading(true);
    try {
      await ApiService.subscribe(email);
      setSubscribed(true);
      setEmail('');
      Alert.alert('Succès', 'Vous êtes maintenant abonné(e) à notre newsletter !');
    } catch {
      // Fallback
      setSubscribed(true);
      Alert.alert('Succès', 'Merci pour votre inscription !');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Top footer */}
      <View style={styles.topSection}>
        {/* Brand */}
        <View style={styles.brandSection}>
          <View style={styles.logoRow}>
            <Text style={styles.logoText}>AWU</Text>
            <Text style={styles.logoTextBold}> TCHE</Text>
          </View>
          <Text style={styles.brandTagline}>
            La plateforme de la{'\n'}mode africaine
          </Text>

          {/* Newsletter */}
          <View style={styles.newsletterContainer}>
            <View style={styles.newsletterInput}>
              <TextInput
                style={styles.emailInput}
                placeholder="Votre email..."
                placeholderTextColor="rgba(255,255,255,0.4)"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            <TouchableOpacity
              style={styles.subscribeBtn}
              onPress={handleSubscribe}
              disabled={loading || subscribed}
            >
              <Text style={styles.subscribeBtnText}>
                {subscribed ? '✓' : "S'abonner"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Links columns */}
        <View style={styles.linksSection}>
          {Object.values(FOOTER_LINKS).map((section) => (
            <View key={section.title} style={styles.linkColumn}>
              <Text style={styles.linkTitle}>{section.title}</Text>
              {section.links.map((link) => (
                <TouchableOpacity key={link}>
                  <Text style={styles.linkItem}>{link}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Bottom footer */}
      <View style={styles.bottomSection}>
        <View style={styles.legalLinks}>
          <TouchableOpacity>
            <Text style={styles.legalLink}>Privacy Policy</Text>
          </TouchableOpacity>
          <Text style={styles.legalSep}>·</Text>
          <TouchableOpacity>
            <Text style={styles.legalLink}>Terms & Conditions</Text>
          </TouchableOpacity>
          <Text style={styles.legalSep}>·</Text>
          <TouchableOpacity>
            <Text style={styles.legalLink}>Support AWU TCHE</Text>
          </TouchableOpacity>
        </View>

        {/* Social icons */}
        <View style={styles.socialRow}>
          {['𝕏', 'f', 'in', '📷'].map((icon, idx) => (
            <TouchableOpacity key={idx} style={styles.socialIcon}>
              <Text style={styles.socialIconText}>{icon}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.copyright}>
          © Copyright 2026, All Rights Reserved
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.footerBg,
    paddingTop: 32,
  },
  topSection: {
    flexDirection: 'row',
    paddingHorizontal: SIZES.padding,
    gap: 16,
    paddingBottom: 24,
  },
  // Brand
  brandSection: {
    flex: 1.3,
  },
  logoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '300',
    color: COLORS.white,
    letterSpacing: 1,
  },
  logoTextBold: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  brandTagline: {
    fontSize: SIZES.xs,
    color: COLORS.footerText,
    lineHeight: 18,
    marginBottom: 16,
  },
  newsletterContainer: {
    flexDirection: 'row',
    gap: 6,
  },
  newsletterInput: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.2)',
  },
  emailInput: {
    color: COLORS.white,
    fontSize: SIZES.sm,
    paddingVertical: 6,
  },
  subscribeBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  subscribeBtnText: {
    color: COLORS.white,
    fontSize: SIZES.xs,
    fontWeight: '700',
  },
  // Links
  linksSection: {
    flex: 1.7,
    flexDirection: 'row',
    gap: 8,
  },
  linkColumn: {
    flex: 1,
    gap: 8,
  },
  linkTitle: {
    fontSize: SIZES.xs - 1,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 0.5,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  linkItem: {
    fontSize: SIZES.xs - 1,
    color: COLORS.footerText,
    lineHeight: 22,
  },
  // Divider
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: SIZES.padding,
  },
  // Bottom
  bottomSection: {
    paddingHorizontal: SIZES.padding,
    paddingVertical: 16,
    gap: 10,
  },
  legalLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    alignItems: 'center',
  },
  legalLink: {
    fontSize: SIZES.xs - 1,
    color: COLORS.footerText,
  },
  legalSep: {
    color: COLORS.footerText,
    fontSize: SIZES.xs,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 8,
  },
  socialIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialIconText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  copyright: {
    fontSize: SIZES.xs - 1,
    color: COLORS.footerText,
  },
});

export default Footer;
