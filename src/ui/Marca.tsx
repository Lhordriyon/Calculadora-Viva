/** O símbolo do jogo: uma trajetória com marcos. */
export function Marca({ classe = 'marca' }: { classe?: string }) {
  return (
    <svg class={classe} aria-hidden="true" viewBox="0 0 512 512">
      <rect width="512" height="512" rx="112" fill="#0c2032"/>
      <circle cx="256" cy="256" r="183" fill="none" stroke="#5ed6c5" stroke-width="12"/>
      <circle cx="82" cy="199" r="17" fill="#5ed6c5"/>
      <path d="M125 383 C194 383 204 266 273 246 S356 180 388 129" fill="none" stroke="#ffcf79" stroke-width="34" stroke-linecap="round"/>
      <circle cx="125" cy="383" r="31" fill="#ffcf79"/>
      <circle cx="273" cy="246" r="27" fill="#ffcf79"/>
      <circle cx="388" cy="129" r="38" fill="#ffcf79"/>
    </svg>
  );
}
