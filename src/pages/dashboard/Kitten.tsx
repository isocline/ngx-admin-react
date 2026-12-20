import { useTheme } from '../../app/ThemeContext';
import { NbCard, NbCardFooter, NbIcon } from '../../lib/nb';

export function Kitten() {
  const { theme } = useTheme();

  return (
    <ngx-kitten className="ngx-scope-ngx-kitten">
      <NbCard className="size-medium" size="medium">
        <div
          className="picture"
          style={{ backgroundImage: `url('assets/images/kitten-${theme}.png')` }}
        ></div>

        <div className="details">
          <div className="h4">UI Kitten</div>
          <div className="description">
            UI Kitten is a framework that contains a set of commonly used UI components styled in a
            similar way. The most awesome thing: you can change themes on the fly by just passing a
            different set of variables. 100% native. Give our kitten a try!
          </div>
        </div>

        <NbCardFooter>
          <a
            href="https://akveo.github.io/react-native-ui-kitten?utm_campaign=ui_kitten%20-%20home%20-%20ngx_admin%20code%20embed&utm_source=ngx_admin&utm_medium=embedded&utm_content=iot_dashboard_kitten_card"
            target="_blank"
            rel="noreferrer"
          >
            <NbIcon icon="globe" pack="eva" />
          </a>
          <a href="https://itunes.apple.com/us/app/kitten-tricks/id1246143230" target="_blank" rel="noreferrer">
            <i className="link-icon ion-social-apple"></i>
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.akveo.kittenTricks"
            target="_blank"
            rel="noreferrer"
          >
            <i className="link-icon ion-social-android"></i>
          </a>
          <a href="https://github.com/akveo/react-native-ui-kitten" target="_blank" rel="noreferrer">
            <NbIcon icon="github" pack="eva" />
          </a>
        </NbCardFooter>
      </NbCard>
    </ngx-kitten>
  );
}
