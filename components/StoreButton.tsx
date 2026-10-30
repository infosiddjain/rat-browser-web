import Icon from "@/components/Icon";
import { PLAY_STORE_URL } from "@/lib/site";

export default function StoreButton() {
  return (
    <a className="btn btn-store" href={PLAY_STORE_URL}>
      <Icon name="play" />
      <div>
        <small>GET IT ON</small>
        <span>Google Play</span>
      </div>
    </a>
  );
}
