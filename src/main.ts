import { createApp } from "vue";
import App from "./App.vue";
import "./index.css";
import router from './router';

import { OhVueIcon, addIcons } from "oh-vue-icons";
import {
  CoLinkedinIn,
  BiGithub,
  GiSkullCrack,
  BiArrowUpRight,
  BiApple,
  BiTicketPerforated,
  BiBadge3D,
  BiPercent,
  BiQrCodeScan,
  BiPeople,
  BiCashStack,
} from "oh-vue-icons/icons";

addIcons(
  CoLinkedinIn,
  BiGithub,
  GiSkullCrack,
  BiArrowUpRight,
  BiApple,
  BiTicketPerforated,
  BiBadge3D,
  BiPercent,
  BiQrCodeScan,
  BiPeople,
  BiCashStack,
);

const app = createApp(App);
app.component("v-icon", OhVueIcon);
app.use(router);
app.mount("#app");
