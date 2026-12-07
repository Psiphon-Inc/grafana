import { css, cx } from '@emotion/css';
import { type FC, type JSX } from 'react';

import { colorManipulator, type GrafanaTheme2, type NavModelItem } from '@grafana/data';
import { selectors } from '@grafana/e2e-selectors';
import { reportInteraction } from '@grafana/runtime';
import { Text, Tooltip, useStyles2, useTheme2 } from '@grafana/ui';
// Psiphon change - import Psiphon logos and login background instead of Grafana ones
import grafanaPsiphonLoginPng from 'img/grafana-psiphon-login.png';
import psiphonLogoPng from 'img/psiphon-logo-512x512.png';
import psiphonPdeIconPng from 'img/psiphon_pde_icon.png';

export interface BrandComponentProps {
  className?: string;
  children?: JSX.Element | JSX.Element[];
}

// Psiphon change - use Psiphon logo on login page instead of Grafana logo
const LoginLogo: FC<BrandComponentProps & { logo?: string }> = ({ className }) => {
  return <img className={className} src={psiphonLogoPng} alt="Psiphon logo" />;
};

const LoginBackground: FC<BrandComponentProps> = ({ className, children }) => {
  const theme = useTheme2();

  // Psiphon change - use custom background image on login page
  const background = css({
    '&:before': {
      content: '""',
      position: 'fixed',
      left: 0,
      right: 0,
      bottom: 0,
      top: 0,
      background: `url(${grafanaPsiphonLoginPng})`,
      backgroundPosition: 'top center',
      backgroundSize: 'auto',
      backgroundRepeat: 'no-repeat',

      opacity: 0,

      [theme.transitions.handleMotion('no-preference', 'reduce')]: {
        transition: 'opacity 3s ease-in-out',
      },

      [theme.breakpoints.up('md')]: {
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      },
    },
  });

  return <div className={cx(background, className)}>{children}</div>;
};

// Psiphon change - use psiphon logo on menu bar instead of Grafana logo
const MenuLogo: FC<BrandComponentProps> = ({ className }) => {
  return <img className={className} src={psiphonPdeIconPng} alt="Psiphon Data Engine" />;
};

// Psiphon change - square icon variant for narrow slots (mega menu header), where the
// wide PDE wordmark does not fit next to the org switcher and dock button
const MenuLogoIcon: FC<BrandComponentProps> = ({ className }) => {
  return <img className={className} src={psiphonLogoPng} alt="Psiphon Data Engine" />;
};

// Psiphon change - support wide wordmark variant for top bar vs square icon for docked mega menu header
export function HomeLogo({
  homeNav,
  onClick,
  wide,
}: {
  homeNav?: NavModelItem;
  onClick?: () => void;
  wide?: boolean;
}) {
  const styles = useStyles2(homeLogoStyles);

  const onHomeClicked = () => {
    reportInteraction('grafana_home_clicked');
    onClick?.();
  };

  return (
    <Tooltip placement="bottom" content={homeNav?.text || 'Home'}>
      <a
        onClick={onHomeClicked}
        data-testid={selectors.components.Breadcrumbs.breadcrumb('Home')}
        className={wide ? styles.homeLogoWide : styles.homeLogo}
        title={homeNav?.text || 'Home'}
        href={homeNav?.url}
      >
        {/* Psiphon change - wide PDE wordmark in top bar, square Psiphon icon in docked mega menu */}
        {wide ? <Branding.MenuLogo /> : <Branding.MenuLogoIcon />}
      </a>
    </Tooltip>
  );
}

function homeLogoStyles(theme: GrafanaTheme2) {
  return {
    homeLogo: css({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: theme.spacing(3),
      width: theme.spacing(3),
      margin: theme.spacing(0, 0.5),
      img: {
        maxHeight: '100%',
        maxWidth: '100%',
      },
    }),
    // Psiphon change - sizing to fit aspect ratio of wide PDE wordmark (726x45) in top bar
    homeLogoWide: css({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: theme.spacing(2),
      width: theme.spacing(32.27),
      maxWidth: '40vw',
      margin: theme.spacing(0, 0.5),
      img: {
        maxHeight: '100%',
        maxWidth: '100%',
        objectFit: 'contain',
      },
    }),
  };
}

export function HomeTitle({ homeNav, onClick }: { homeNav?: NavModelItem; onClick?: () => void }) {
  const styles = useStyles2(homeTitleStyles);

  const onHomeClicked = () => {
    reportInteraction('grafana_home_clicked');
    onClick?.();
  };

  return (
    <a onClick={onHomeClicked} className={styles.homeTitle} title={homeNav?.text || 'Home'} href={homeNav?.url}>
      <Text variant="body" truncate>
        {Branding.AppTitle}
      </Text>
    </a>
  );
}

function homeTitleStyles(theme: GrafanaTheme2) {
  return {
    homeTitle: css({
      borderRadius: theme.shape.radius.default,
      color: theme.colors.text.primary,
      padding: theme.spacing(0.25, 0.75),
      margin: theme.spacing(0, -0.75),
      textDecoration: 'none',

      '&:hover, &:focus': {
        backgroundColor: theme.colors.secondary.transparent,
      },

      [theme.transitions.handleMotion('no-preference', 'reduce')]: {
        transition: theme.transitions.create(['background-color'], {
          duration: theme.transitions.duration.short,
        }),
      },
    }),
  };
}

const LoginBoxBackground = () => {
  const theme = useTheme2();
  return css({
    background: colorManipulator.alpha(theme.colors.background.primary, 0.7),
    backgroundSize: 'cover',
  });
};

// Psiphon change - remove Grafana welcome message on login page and change app title
export class Branding {
  static LoginLogo = LoginLogo;
  static LoginBackground = LoginBackground;
  static MenuLogo = MenuLogo;
  // Psiphon change - square icon variant for narrow slots
  static MenuLogoIcon = MenuLogoIcon;
  static LoginBoxBackground = LoginBoxBackground;
  static AppTitle = 'Psiphon Data Engine';
  // Psiphon note - LoginTitle is never rendered (our LoginLayout removes the welcome
  // message) but the field must exist because PasswordlessConfirmationForm assigns to it.
  static LoginTitle = 'Welcome to Psiphon Data Engine';
  static HideEdition = false;
  static GetLoginSubTitle = (): null | string => {
    return null;
  };
}
