// header.js
const LOGO_SVG = `<svg id="Layer_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 184.99 65.62"><defs><style>.st0{fill:#519646;}</style></defs><path class="st0" d="M31.71,20.35c0-1-.16-1.86-.48-2.55-.32-.7-.76-1.27-1.31-1.7-.55-.44-1.22-.76-2-.97-.78-.21-1.63-.32-2.58-.32-1.71,0-3.25.33-4.61.99-1.36.67-2.61,1.65-3.74,2.94-.62.68-1.26,1.51-1.92,2.47-.66.97-1.27,2.01-1.82,3.11-.55,1.1-1.01,2.21-1.36,3.32-.36,1.12-.53,2.16-.53,3.13,0,1.04.15,1.9.46,2.6.31.7.73,1.25,1.28,1.65.55.41,1.21.7,1.97.88.76.17,1.59.26,2.51.26,1.9,0,3.71-.5,5.41-1.5,1.7-1,3.2-2.28,4.5-3.81,1.29-1.54,2.32-3.24,3.08-5.1.76-1.86,1.14-3.67,1.14-5.41M34.14,20.69c-.03,2.01-.5,3.97-1.41,5.88-.91,1.91-2.1,3.6-3.57,5.1-1.47,1.49-3.18,2.69-5.12,3.59-1.94.91-3.96,1.36-6.07,1.36-1.26,0-2.44-.1-3.52-.29-1.09-.2-2.03-.54-2.82-1.02-.79-.48-1.42-1.13-1.89-1.94-.47-.81-.7-1.83-.7-3.06,0-1.04.19-2.12.56-3.27.37-1.15.85-2.27,1.43-3.38.59-1.1,1.25-2.14,2-3.11.74-.97,1.47-1.79,2.18-2.43,1.39-1.27,2.96-2.19,4.71-2.77,1.75-.59,3.54-.88,5.4-.88,1,0,2.03.1,3.08.29,1.06.2,2.01.53,2.87.99.86.47,1.56,1.11,2.11,1.9.55.79.81,1.81.78,3.03"/><path class="st0" d="M64.55,1.46c0,.13-.03.35-.08.68-.05.33-.1.68-.14,1.07-.05.39-.1.78-.15,1.17-.05.39-.07.68-.07.88-.06.06-.14.1-.24.1-.07,0-.13-.04-.19-.1.06-.26.1-.49.12-.69.01-.19.02-.39.02-.58,0-.64-.27-1.15-.8-1.51-.53-.36-1.29-.53-2.26-.53-.68,0-1.39.11-2.12.34-.73.23-1.47.64-2.23,1.22-.76.58-1.56,1.36-2.38,2.33-.83.97-1.68,2.2-2.56,3.69-.49.84-1.08,1.92-1.79,3.25-.71,1.33-1.47,2.75-2.28,4.25-.81,1.51-1.61,3.04-2.43,4.61-.81,1.57-1.55,3.03-2.23,4.39.29,0,.78,0,1.45-.02.68-.01,1.38-.02,2.09-.02h3.15c.16.09.22.25.15.48h-.97c-.52,0-1.13,0-1.84.02-.71.02-1.45.04-2.21.06-.76.01-1.45.02-2.07.02-1.06,2.07-2.19,4.15-3.37,6.23-1.18,2.09-2.36,4.11-3.54,6.06-1.19,1.94-2.35,3.74-3.5,5.41-1.15,1.66-2.21,3.12-3.18,4.39-2.43,3.11-4.74,5.74-6.92,7.89-2.19,2.15-4.26,3.9-6.24,5.24-1.97,1.34-3.83,2.32-5.56,2.91-1.73.6-3.38.9-4.93.9-.46,0-.95-.05-1.49-.15-.53-.1-1.05-.29-1.55-.59-.5-.29-.95-.71-1.34-1.24-.39-.53-.68-1.23-.88-2.11,0-.26.03-.37.1-.34.06.03.12.13.19.29.03.22.17.52.39.9.22.37.56.73.99,1.09.44.35.98.65,1.63.89.65.24,1.43.37,2.33.37,1.46-.04,3.04-.3,4.74-.8,1.7-.5,3.49-1.38,5.36-2.65,1.88-1.26,3.85-2.96,5.91-5.08,2.06-2.12,4.18-4.79,6.39-8.03,1.16-1.72,2.32-3.56,3.47-5.52,1.15-1.96,2.27-3.91,3.35-5.83,1.08-1.92,2.1-3.78,3.06-5.56.95-1.78,1.82-3.34,2.6-4.66-1.39.1-2.49.19-3.3.29-.81.1-1.46.25-1.94.46-.49.21-.87.52-1.14.92-.28.41-.59.96-.95,1.67l-.14-.05c.45-1.06.9-1.87,1.36-2.4.45-.53.87-.87,1.26-.99.26-.07.61-.13,1.05-.2.44-.07.91-.11,1.41-.15.5-.03,1-.06,1.48-.1.49-.03.91-.05,1.26-.05,1.62-2.98,3.18-5.74,4.69-8.27,1.5-2.55,3.07-5.03,4.68-7.46.88-1.33,1.81-2.61,2.81-3.86,1.01-1.25,2.03-2.35,3.07-3.31,1.03-.96,2.06-1.71,3.08-2.29,1.02-.56,2-.85,2.94-.85.65,0,1.21.15,1.7.44.49.29.73.63.73,1.02"/><path class="st0" d="M51.87,26.62c0-.42-.21-.63-.63-.63-.32,0-.66.12-.99.36-.34.24-.67.56-.99.95-.33.39-.64.81-.93,1.26-.29.45-.53.89-.72,1.31.06.03.18.05.34.07.16,0,.3.02.39.02.94,0,1.77-.33,2.48-.99.71-.66,1.07-1.45,1.07-2.36M56.97,30.41c-.54.68-1.2,1.39-1.96,2.11-.76.73-1.59,1.39-2.48,1.99-.89.6-1.81,1.09-2.77,1.45-.95.38-1.9.56-2.84.56-1.52,0-2.28-.67-2.28-2.04,0-.9.23-1.88.7-2.93.47-1.05,1.07-2.02,1.82-2.92.74-.89,1.57-1.63,2.46-2.23.89-.6,1.73-.9,2.55-.9.45,0,.76.08.95.25.17.16.26.37.26.63,0,.39-.12.81-.36,1.26-.25.46-.61.89-1.09,1.29-.49.41-1.1.74-1.85,1.03-.74.27-1.63.41-2.67.41-.16.29-.34.75-.53,1.38-.19.63-.29,1.27-.29,1.91,0,1.33.6,2,1.79,2,.75,0,1.52-.18,2.31-.54.79-.35,1.56-.8,2.31-1.33.74-.53,1.43-1.12,2.06-1.75.63-.63,1.16-1.22,1.58-1.77.06-.06.14-.08.22-.05.08.03.11.1.11.19"/><path class="st0" d="M65.47,26.28c-.19.23-.39.5-.61.82-.22.33-.35.57-.41.73-.03.1-.1.15-.19.15-.04,0-.08-.05-.15-.15-.06-.09-.15-.2-.26-.31-.12-.11-.27-.22-.46-.32-.19-.1-.47-.15-.83-.15-.42,0-.89.15-1.41.44-.52.29-.97.62-1.36.97-.61.52-1.16,1.09-1.63,1.71-.47.61-.91,1.25-1.33,1.91-.43.67-.83,1.35-1.22,2.04-.38.7-.8,1.4-1.26,2.12-.03.1-.13.15-.29.15-.07,0-.2-.09-.41-.29-.21-.19-.32-.34-.32-.44,0-.19.11-.49.34-.88.52-.91,1.04-1.82,1.58-2.74.53-.92,1.03-1.79,1.5-2.6.47-.81.88-1.51,1.24-2.11.36-.6.6-1.04.73-1.33.17-.29.27-.44.35-.44.06,0,.23.08.48.25.26.16.39.38.39.67,0,.11-.06.26-.17.49-.11.23-.24.46-.39.7-.14.24-.28.48-.41.7-.13.23-.23.39-.29.49-.09.16-.11.24-.05.24s.15-.05.25-.15c.32-.32.72-.68,1.19-1.07.47-.39.96-.75,1.47-1.09.52-.34,1.03-.62,1.53-.85.5-.23.95-.34,1.34-.34.29,0,.54.07.75.22.21.15.31.3.31.46"/><path class="st0" d="M88.34,18.75c0,.81-.25,1.69-.75,2.65-.5.95-1.22,1.84-2.16,2.66-.94.83-2.08,1.51-3.43,2.05-1.34.53-2.87.8-4.59.8-.81,0-1.53-.11-2.14-.34-.1-.07-.14-.13-.14-.19,0-.14.06-.2.19-.2.16.06.46.13.9.2.44.06.85.09,1.24.09,1.23,0,2.37-.24,3.42-.72,1.05-.49,1.96-1.12,2.72-1.9.76-.78,1.36-1.65,1.8-2.62.43-.97.65-1.94.65-2.91,0-1.36-.41-2.29-1.23-2.77-.83-.49-1.82-.73-2.99-.73-.81,0-1.54.08-2.19.24-.42.13-.74.41-.97.83-.62,1.03-1.35,2.28-2.21,3.71-.85,1.44-1.72,2.94-2.6,4.47-.88,1.54-1.71,3.04-2.52,4.5-.81,1.46-1.49,2.72-2.04,3.79-.36.71-.53,1.3-.53,1.75,0,.62.26,1.05.78,1.29.52.24,1.3.36,2.33.36.36,0,.54.05.54.15s-.08.16-.24.2c-.58.09-1.23.18-1.97.25-.73.06-1.45.1-2.16.1-.13,0-.33-.01-.61-.05-.28-.03-.54-.08-.8-.16-.26-.09-.49-.2-.68-.34-.19-.15-.29-.35-.29-.61,0-.2.08-.49.25-.87.45-1,1.05-2.13,1.8-3.4.74-1.27,1.45-2.47,2.13-3.6.81-1.36,1.68-2.87,2.62-4.54.94-1.67,1.77-3.17,2.48-4.5.06-.09.16-.28.29-.55.13-.28.25-.56.38-.86.13-.29.25-.57.34-.82.09-.26.14-.44.14-.54,0-.13-.08-.2-.24-.2-1.04.03-2.05.11-3.04.25-.98.12-1.99.19-3.04.19-.61,0-.92-.18-.92-.54,0-.07.05-.23.17-.51.11-.28.21-.41.31-.41.06,0,.12.07.15.2.03.16.22.27.58.34.29.06.65.1,1.06.12.43.02.83.02,1.22.02.97,0,1.96-.03,2.96-.09,1-.06,1.95-.14,2.84-.24.89-.1,1.69-.18,2.38-.25.7-.06,1.24-.1,1.63-.1.71,0,1.43.07,2.16.2.73.13,1.39.36,1.99.7.6.34,1.08.8,1.46,1.36.37.56.56,1.27.56,2.12"/><path class="st0" d="M94.66,26.28c-.19.23-.4.5-.61.82-.21.33-.34.57-.41.73-.03.1-.09.15-.19.15-.04,0-.08-.05-.15-.15-.07-.09-.15-.2-.27-.31-.11-.11-.27-.22-.46-.32-.2-.1-.47-.15-.83-.15-.42,0-.89.15-1.41.44-.52.29-.97.62-1.36.97-.61.52-1.16,1.09-1.63,1.71-.47.61-.91,1.25-1.33,1.91-.42.67-.82,1.35-1.21,2.04-.39.7-.81,1.4-1.26,2.12-.03.1-.13.15-.29.15-.07,0-.2-.09-.41-.29-.21-.19-.31-.34-.31-.44,0-.19.11-.49.34-.88.52-.91,1.04-1.82,1.58-2.74.53-.92,1.03-1.79,1.5-2.6.47-.81.88-1.51,1.24-2.11.35-.6.59-1.04.73-1.33.16-.29.27-.44.34-.44.06,0,.23.08.49.25.26.16.38.38.38.67,0,.11-.06.26-.17.49-.11.23-.24.46-.39.7-.15.24-.29.48-.41.7-.13.23-.23.39-.29.49-.1.16-.12.24-.05.24.06,0,.14-.05.24-.15.32-.32.72-.68,1.19-1.07.46-.39.96-.75,1.48-1.09.52-.34,1.03-.62,1.53-.85.5-.23.95-.34,1.33-.34.29,0,.54.07.75.22.21.15.32.3.32.46"/><path class="st0" d="M100,26.62c0-.42-.21-.63-.63-.63-.32,0-.66.12-1,.36-.34.24-.67.56-1,.95-.32.39-.63.81-.92,1.26-.29.45-.53.89-.73,1.31.06.03.18.05.35.07.16,0,.29.02.38.02.94,0,1.76-.33,2.48-.99.72-.66,1.07-1.45,1.07-2.36M105.1,30.41c-.55.68-1.21,1.39-1.97,2.11-.76.73-1.59,1.39-2.48,1.99-.89.6-1.82,1.09-2.77,1.45-.95.38-1.9.56-2.84.56-1.52,0-2.28-.67-2.28-2.04,0-.9.23-1.88.7-2.93.47-1.05,1.08-2.02,1.83-2.92.75-.89,1.57-1.63,2.46-2.23.89-.6,1.74-.9,2.54-.9.45,0,.77.08.95.25.17.16.27.37.27.63,0,.39-.12.81-.37,1.26-.24.46-.61.89-1.09,1.29-.49.41-1.1.74-1.84,1.03-.74.27-1.64.41-2.67.41-.16.29-.34.75-.53,1.38-.2.63-.29,1.27-.29,1.91,0,1.33.6,2,1.8,2,.74,0,1.51-.18,2.31-.54.79-.35,1.56-.8,2.3-1.33.75-.53,1.44-1.12,2.07-1.75.63-.63,1.16-1.22,1.58-1.77.07-.06.14-.08.22-.05.08.03.12.1.12.19"/><path class="st0" d="M109.81,27.3c-.1.16-.18.18-.25.05-.19-.43-.59-.63-1.21-.63-.46,0-.91.13-1.37.39-.45.26-.68.65-.68,1.17,0,.25.09.52.25.78.16.26.39.6.68,1.02.26.39.5.77.72,1.17.23.39.35.79.35,1.21,0,.85-.2,1.54-.59,2.07-.39.53-.85.96-1.38,1.28-.53.33-1.08.55-1.63.66-.55.11-.99.17-1.31.17-1.98,0-3.06-.66-3.26-1.99.16-.1.35-.22.56-.36.21-.15.37-.28.46-.41.06,0,.12.07.15.19.16.58.47,1.09.92,1.51.46.41.99.62,1.61.62.26,0,.57-.02.92-.07.36-.05.69-.16,1-.34.31-.17.58-.43.8-.75.22-.32.34-.76.34-1.31,0-.42-.08-.81-.24-1.17-.16-.36-.34-.68-.53-.97-.2-.32-.39-.65-.59-.97-.2-.32-.29-.68-.29-1.06s.14-.81.41-1.27c.27-.45.63-.87,1.05-1.24.42-.37.88-.69,1.38-.95.5-.26,1-.38,1.48-.38.52,0,.77.16.77.48-.1.16-.19.35-.29.56-.09.21-.18.39-.24.56"/><path class="st0" d="M118.5,27.3c-.09.16-.18.18-.24.05-.2-.43-.6-.63-1.22-.63-.45,0-.91.13-1.36.39-.46.26-.68.65-.68,1.17,0,.25.08.52.25.78.16.26.38.6.67,1.02.26.39.5.77.73,1.17.23.39.34.79.34,1.21,0,.85-.19,1.54-.58,2.07-.39.53-.85.96-1.38,1.28-.54.33-1.08.55-1.63.66-.55.11-.98.17-1.31.17-1.98,0-3.06-.66-3.26-1.99.16-.1.35-.22.56-.36.21-.15.37-.28.46-.41.06,0,.11.07.14.19.16.58.47,1.09.92,1.51.45.41.98.62,1.6.62.26,0,.57-.02.92-.07.36-.05.69-.16,1-.34.31-.17.57-.43.81-.75.22-.32.34-.76.34-1.31,0-.42-.08-.81-.25-1.17-.16-.36-.34-.68-.54-.97-.19-.32-.38-.65-.58-.97-.2-.32-.29-.68-.29-1.06s.14-.81.41-1.27c.28-.45.62-.87,1.05-1.24.42-.37.89-.69,1.39-.95.5-.26,1-.38,1.48-.38.51,0,.77.16.77.48-.1.16-.19.35-.29.56-.1.21-.17.39-.24.56"/><path class="st0" d="M39.78,41.62h.68l-.03.7c.14-.25.31-.44.51-.59.2-.14.43-.2.69-.2.05,0,.1,0,.16.01.06.01.11.03.16.05v.69c-.15-.05-.26-.08-.34-.08-.18,0-.34.04-.49.11-.14.06-.26.15-.36.27-.1.12-.17.25-.22.4-.06.15-.08.31-.08.47v2.79h-.68v-4.63Z"/><path class="st0" d="M50.1,43.53c0-.2-.05-.38-.11-.55-.06-.17-.16-.32-.27-.45-.12-.12-.26-.22-.43-.29-.17-.07-.36-.11-.56-.11-.2,0-.37.05-.54.12-.16.07-.3.18-.42.3-.12.13-.22.28-.29.45-.07.17-.11.34-.11.53h2.74ZM47.36,44.06c0,.21.04.42.11.62.07.21.17.39.3.54.12.16.27.28.44.38.17.1.36.14.55.14.66,0,1.1-.31,1.32-.92h.62c-.05.24-.14.45-.26.64-.12.19-.27.34-.44.48-.17.13-.37.23-.58.3-.21.06-.43.1-.65.1-.33,0-.62-.07-.88-.2-.26-.13-.48-.31-.67-.54-.18-.22-.33-.48-.43-.78-.1-.3-.15-.62-.15-.95,0-.31.05-.61.15-.89.1-.28.24-.53.43-.74.18-.21.4-.38.67-.51.25-.12.55-.18.87-.18.31,0,.59.06.85.17.25.11.47.27.64.47.18.2.31.44.41.71.09.27.14.57.14.89v.28h-3.44Z"/><polygon class="st0" points="57.75 43.32 59.49 46.25 58.68 46.25 57.27 43.81 56.42 44.66 56.42 46.25 55.73 46.25 55.73 39.76 56.42 39.76 56.42 43.75 58.61 41.62 59.45 41.62 57.75 43.32"/><rect class="st0" x="64.56" y="39.76" width=".68" height="6.48"/><path class="st0" d="M73.34,43.63c-.09.1-.22.18-.37.25-.15.07-.31.13-.49.19-.17.05-.35.1-.52.15-.18.05-.33.11-.48.18-.14.07-.25.15-.35.25-.09.1-.13.22-.13.36s.02.25.07.34c.04.09.11.17.18.23.08.06.16.11.26.13.09.02.19.04.29.04.28,0,.56-.09.84-.25.27-.17.51-.44.71-.8v-1.06ZM70.44,42.86c.01-.23.08-.43.19-.59.11-.16.26-.3.43-.42.17-.1.36-.19.57-.23.21-.06.42-.08.62-.08.23,0,.45.02.66.07.22.05.41.13.57.24.16.11.3.25.4.43.1.17.15.38.15.63v2.44s.01.1.03.14c.01.05.04.09.07.13.03.04.06.07.11.09.04.02.08.04.12.04s.07,0,.11-.02c.04,0,.08-.01.12-.03v.56c-.1.03-.18.05-.25.06-.07.01-.15.02-.23.02-.2,0-.36-.07-.49-.22-.13-.14-.2-.37-.22-.67-.15.19-.29.35-.43.46-.14.12-.29.2-.43.27-.14.07-.29.11-.42.13-.15.02-.3.03-.44.03-.19,0-.37-.03-.54-.09-.16-.06-.31-.15-.43-.27-.13-.11-.23-.25-.3-.42-.07-.16-.1-.34-.1-.53s.04-.37.13-.51c.08-.14.2-.26.34-.36.14-.1.3-.19.48-.26.18-.07.37-.14.55-.19.19-.05.38-.11.56-.15.18-.05.34-.11.48-.17.15-.06.26-.12.34-.21.09-.08.13-.18.13-.29,0-.28-.09-.47-.29-.59-.2-.12-.47-.18-.83-.18-.13,0-.26.01-.39.05-.12.03-.23.06-.32.12-.1.06-.17.13-.24.23-.06.09-.1.2-.12.33h-.71Z"/><path class="st0" d="M79.55,41.62h.68v.73c.1-.15.21-.27.33-.37.12-.1.24-.19.37-.26.13-.06.25-.11.38-.14.13-.02.25-.04.37-.04.23,0,.45.06.66.19.2.13.39.35.56.66.09-.15.19-.28.31-.38.12-.11.25-.2.38-.27.13-.07.27-.12.4-.15.14-.03.28-.05.41-.05.21,0,.41.04.58.11.19.07.34.17.46.3.13.13.23.27.3.45.07.17.11.36.11.55v3.32h-.68v-3.13c0-.19-.02-.35-.08-.48-.06-.12-.13-.22-.21-.3-.08-.08-.18-.12-.3-.16-.11-.03-.22-.05-.32-.05-.14,0-.29.03-.43.1-.14.06-.28.15-.4.26-.11.12-.21.25-.28.4-.07.15-.11.32-.11.5v2.86h-.67v-3.13c0-.19-.03-.35-.09-.48-.06-.12-.13-.22-.21-.3-.08-.08-.18-.12-.28-.16-.11-.03-.2-.05-.29-.05-.18,0-.35.05-.51.12-.16.08-.29.19-.41.32-.11.13-.2.27-.27.43-.07.15-.1.3-.1.43v2.81h-.68v-4.63Z"/><path class="st0" d="M93.87,43.63c-.1.1-.22.18-.37.25-.15.07-.31.13-.49.19-.17.05-.35.1-.52.15-.18.05-.34.11-.48.18-.15.07-.26.15-.35.25-.09.1-.13.22-.13.36s.02.25.07.34c.04.09.1.17.18.23.08.06.17.11.26.13.1.02.19.04.29.04.29,0,.57-.09.84-.25.27-.17.51-.44.71-.8v-1.06ZM90.97,42.86c0-.23.08-.43.19-.59.12-.16.25-.3.42-.42.17-.1.36-.19.57-.23.21-.06.42-.08.63-.08.23,0,.45.02.66.07.22.05.41.13.57.24.16.11.3.25.4.43.1.17.15.38.15.63v2.44s0,.1.03.14c.02.05.04.09.07.13.04.04.07.07.11.09.04.02.08.04.13.04.03,0,.07,0,.11-.02.03,0,.08-.01.12-.03v.56c-.1.03-.18.05-.25.06-.07.01-.15.02-.23.02-.2,0-.36-.07-.49-.22-.13-.14-.21-.37-.22-.67-.15.19-.29.35-.44.46-.14.12-.29.2-.42.27-.14.07-.29.11-.43.13-.14.02-.29.03-.44.03-.19,0-.36-.03-.53-.09-.17-.06-.31-.15-.43-.27-.13-.11-.22-.25-.29-.42-.07-.16-.11-.34-.11-.53s.04-.37.13-.51c.09-.14.21-.26.34-.36.14-.1.3-.19.49-.26.18-.07.36-.14.55-.19.19-.05.37-.11.55-.15.18-.05.34-.11.48-.17.15-.06.26-.12.35-.21.08-.08.13-.18.13-.29,0-.28-.1-.47-.29-.59-.2-.12-.47-.18-.82-.18-.14,0-.27.01-.39.05-.12.03-.24.06-.33.12-.09.06-.17.13-.23.23-.06.09-.11.2-.13.33h-.71Z"/><path class="st0" d="M103.6,46.25h.68v-4.63h-.68v4.63ZM103.6,40.56h.68v-.8h-.68v.8Z"/><path class="st0" d="M113.41,43.99c0,.24.04.47.1.68.07.21.17.39.29.55.12.16.26.28.42.37.16.09.34.14.53.14.21,0,.39-.05.55-.15.16-.09.3-.22.42-.38.11-.16.21-.35.27-.58.06-.21.1-.45.1-.71s-.04-.48-.1-.7c-.06-.21-.15-.41-.27-.57-.12-.16-.25-.29-.42-.38-.16-.09-.34-.14-.55-.14s-.38.05-.55.14c-.17.09-.31.22-.42.38-.12.16-.21.36-.28.57-.06.22-.1.45-.1.7v.08ZM112.74,41.62h.68v.7c.08-.13.18-.24.28-.34.11-.1.22-.19.34-.26.12-.07.25-.12.38-.15.13-.03.26-.05.38-.05.32,0,.6.06.85.19.24.12.45.29.62.51.17.21.3.47.4.76.08.29.13.6.13.93s-.04.65-.13.94c-.09.29-.22.55-.38.77-.17.22-.38.39-.62.52-.25.12-.53.18-.84.18-.12,0-.24-.01-.37-.04-.13-.03-.26-.08-.37-.15-.13-.07-.25-.15-.36-.24-.11-.1-.21-.21-.29-.34v2.6h-.68v-6.52Z"/><path class="st0" d="M122.4,43.93c0,.25.04.48.1.7.06.21.16.41.28.57.12.16.27.29.44.39.18.09.37.14.59.14s.42-.05.59-.14c.18-.09.33-.23.45-.39.12-.16.22-.35.29-.57.07-.22.1-.45.1-.7s-.03-.48-.1-.7c-.07-.22-.16-.4-.29-.57-.12-.17-.27-.3-.45-.39-.17-.1-.37-.15-.59-.15s-.41.05-.59.15c-.17.09-.32.21-.44.39-.12.16-.22.35-.28.57-.06.22-.1.45-.1.7M121.73,43.93c0-.33.04-.64.13-.93.09-.29.22-.55.41-.76.17-.22.39-.39.66-.52.26-.12.55-.19.89-.19s.64.06.9.19c.27.13.48.3.67.52.18.21.32.47.41.76.09.29.14.6.14.93s-.04.64-.14.93c-.09.29-.23.54-.41.76-.18.22-.4.38-.67.51-.26.13-.56.18-.9.18s-.63-.05-.89-.18c-.26-.12-.48-.29-.66-.51-.18-.22-.32-.47-.41-.76-.09-.3-.13-.6-.13-.93"/><rect class="st0" x="131.04" y="39.76" width=".67" height="6.48"/><path class="st0" d="M136.97,46.25h.67v-4.63h-.67v4.63ZM136.97,40.56h.67v-.8h-.67v.8Z"/><path class="st0" d="M146.04,43.87c0-.24-.03-.46-.09-.67-.06-.21-.14-.39-.24-.55-.1-.15-.24-.28-.39-.37-.15-.09-.32-.14-.52-.14-.2,0-.39.05-.56.14-.17.09-.32.22-.44.38-.13.16-.23.35-.29.56-.07.21-.1.46-.1.7s.04.49.1.71c.07.21.17.41.29.57.12.17.27.29.44.4.17.09.35.14.56.14s.37-.05.53-.14c.16-.1.29-.23.4-.38.11-.16.19-.36.25-.57.06-.22.08-.45.08-.7v-.07ZM146.74,46.35c0,.32-.05.6-.16.85-.1.24-.25.45-.43.6-.19.17-.39.29-.63.38-.23.09-.48.12-.73.12-.43,0-.82-.11-1.14-.34-.33-.22-.57-.58-.74-1.07h.69c.13.29.29.49.48.62.2.12.43.18.71.18.18,0,.34-.03.49-.09.15-.06.29-.15.4-.27.12-.12.21-.25.27-.41.07-.16.09-.33.09-.53v-.81c-.15.26-.35.45-.58.57-.22.13-.46.19-.7.19-.31,0-.6-.06-.85-.19-.25-.12-.46-.3-.64-.52-.18-.22-.31-.47-.4-.77-.1-.3-.14-.61-.14-.95s.04-.64.13-.93c.1-.29.23-.54.4-.76.17-.21.38-.38.62-.51.24-.12.51-.19.81-.19.11,0,.22.01.33.03.12.03.23.06.35.12.12.05.24.13.35.22.12.09.22.31.36v-.66h.7v4.74Z"/><path class="st0" d="M151.67,41.62h.68l-.03.7c.14-.25.31-.44.5-.59.19-.14.43-.2.68-.2.05,0,.11,0,.16.01.07.01.11.03.16.05v.69c-.15-.05-.25-.08-.33-.08-.19,0-.35.04-.49.11-.14.06-.26.15-.36.27-.09.12-.17.25-.22.4-.05.15-.08.31-.08.47v2.79h-.68v-4.63Z"/><path class="st0" d="M161.55,43.63c-.1.1-.22.18-.37.25-.15.07-.31.13-.49.19-.18.05-.35.1-.52.15-.18.05-.34.11-.48.18-.14.07-.26.15-.35.25-.09.1-.13.22-.13.36s.02.25.07.34c.04.09.1.17.18.23.08.06.17.11.26.13.09.02.19.04.29.04.28,0,.56-.09.84-.25.27-.17.51-.44.71-.8v-1.06ZM158.65,42.86c.02-.23.08-.43.2-.59.1-.16.25-.3.42-.42.17-.1.36-.19.56-.23.21-.06.42-.08.63-.08.23,0,.45.02.66.07.22.05.41.13.57.24.17.11.3.25.4.43.11.17.15.38.15.63v2.44s.01.1.03.14c.02.05.05.09.07.13.04.04.07.07.11.09.03.02.08.04.12.04.04,0,.07,0,.11-.02.04,0,.08-.01.12-.03v.56c-.1.03-.18.05-.25.06-.07.01-.15.02-.23.02-.19,0-.35-.07-.48-.22-.13-.14-.2-.37-.22-.67-.16.19-.3.35-.43.46-.15.12-.29.2-.43.27-.14.07-.29.11-.43.13-.15.02-.29.03-.44.03-.19,0-.37-.03-.54-.09-.16-.06-.31-.15-.43-.27-.12-.11-.22-.25-.29-.42-.07-.16-.11-.34-.11-.53s.05-.37.14-.51c.08-.14.2-.26.34-.36.14-.1.3-.19.48-.26.18-.07.36-.14.55-.19.19-.05.38-.11.55-.15.18-.05.34-.11.48-.17.14-.06.26-.12.35-.21.09-.08.13-.18.13-.29,0-.28-.1-.47-.29-.59-.19-.12-.47-.18-.82-.18-.14,0-.27.01-.39.05-.12.03-.23.06-.33.12-.09.06-.16.13-.23.23-.06.09-.1.2-.12.33h-.72Z"/><path class="st0" d="M168.32,41.62v-1.14c0-.12.02-.24.07-.35.04-.11.1-.21.19-.29.08-.08.19-.14.31-.19.12-.04.26-.07.41-.07.08,0,.17.02.27.05.12.03.21.07.31.12v.54c-.08-.03-.15-.05-.21-.07-.06-.02-.12-.03-.15-.03-.15,0-.28.03-.37.1-.1.07-.15.18-.15.32v1.01h.82v.6h-.82v4.03h-.68v-4.03h-.8v-.6h.8Z"/><path class="st0" d="M174.95,46.25h.68v-4.63h-.68v4.63ZM174.95,40.56h.68v-.8h-.68v.8Z"/><path class="st0" d="M183.74,43.63c-.1.1-.22.18-.37.25-.15.07-.31.13-.49.19-.18.05-.35.1-.53.15-.18.05-.34.11-.48.18-.14.07-.26.15-.35.25-.09.1-.13.22-.13.36s.03.25.06.34c.05.09.11.17.19.23.08.06.16.11.25.13.1.02.2.04.3.04.29,0,.56-.09.83-.25.27-.17.52-.44.71-.8v-1.06ZM180.84,42.86c.01-.23.07-.43.18-.59.12-.16.25-.3.43-.42.17-.1.36-.19.57-.23.2-.06.41-.08.62-.08.23,0,.45.02.66.07.21.05.41.13.57.24.17.11.3.25.4.43.1.17.16.38.16.63v2.44s0,.1.03.14c.02.05.04.09.07.13.03.04.07.07.11.09.04.02.08.04.12.04.04,0,.07,0,.11-.02.04,0,.08-.01.12-.03v.56c-.1.03-.18.05-.25.06-.06.01-.14.02-.22.02-.2,0-.36-.07-.49-.22-.12-.14-.2-.37-.22-.67-.15.19-.29.35-.43.46-.14.12-.28.2-.43.27-.14.07-.28.11-.43.13-.15.02-.29.03-.44.03-.19,0-.37-.03-.54-.09-.17-.06-.31-.15-.43-.27-.12-.11-.22-.25-.29-.42-.07-.16-.1-.34-.1-.53s.04-.37.13-.51c.08-.14.2-.26.34-.36.15-.1.3-.19.48-.26.18-.07.37-.14.55-.19.19-.05.38-.11.56-.15.18-.05.34-.11.48-.17.14-.06.25-.12.35-.21.09-.08.12-.18.12-.29,0-.28-.1-.47-.29-.59-.19-.12-.46-.18-.83-.18-.13,0-.27.01-.38.05-.12.03-.23.06-.33.12-.09.06-.17.13-.23.23-.06.09-.1.2-.13.33h-.7Z"/></svg>`;

let editingItemId = null; 
let lastCartState = null; 

// Funkcje pomocnicze dla 1 koszyka
function getCart() {
  return JSON.parse(localStorage.getItem('opCart') || '[]');
}
function saveCart(data) {
  localStorage.setItem('opCart', JSON.stringify(data));
}

window.addEventListener('storage', (e) => {
  if (e.key === 'opCart') {
    editingItemId = null;
    updateCart();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('input[type="number"]').forEach(input => {
    if (!input.hasAttribute('max')) input.setAttribute('max', '999999');
  });
});

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 's') {
    e.preventDefault();
    if (typeof exportCart === 'function') exportCart();
  }
  if (e.key === 'Escape') {
    const cart = document.getElementById('cartPanel');
    if (cart && cart.classList.contains('open')) {
      cart.classList.remove('open');
      editingItemId = null;
      updateCart();
    }
  }
  if (e.altKey && e.key === 'c') {
    e.preventDefault();
    const cart = document.getElementById('cartPanel');
    if (cart) cart.classList.toggle('open');
  }
});

function initHeader(activePage) {
  const links = [
    ['NARZĘDZIA', 'index.html'],
    ['MONTAŻ', 'kalkulator-montazowy.html'],
    ['BANERY', 'kalkulator-oczek.html'],
    ['DPI', 'kalkulator-dpi.html'],
    ['WAGA', 'kalkulator-wagi.html'],
    ['PORÓWNYWARKA', 'porownywarka.html']
  ];
  const navHtml = links.map(([label, url]) => 
    `<a href="${url}" class="${activePage === url ? 'active' : ''}">${label}</a>`).join('');
  document.getElementById('header-placeholder').innerHTML = `
    <div class="logo">${LOGO_SVG}</div>
    <nav class="nav">${navHtml}</nav>`;

  if (!document.getElementById('floatingCart')) initCart();
}

function initCart() {
  if (document.getElementById('floatingCart')) return;
  
  const savedShip = localStorage.getItem('opShip') || 'none';
  const cartHTML = `
    <div class="floating-cart" id="floatingCart" aria-label="Otwórz koszyk">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
      <span style="font-weight:600;font-size:14px;letter-spacing:0.5px">Zestawienie</span>
      <div class="cart-badge" id="cartBadge">0</div>
    </div>
    <div class="cart-panel" id="cartPanel">
      <div class="cart-header">
        <h3>Zestawienie Wycen</h3>
        <button id="closeCart" class="close-cart" aria-label="Zamknij koszyk">&times;</button>
      </div>
      
      <div style="display:flex; gap:10px; padding: 12px 24px; background: #fdfdfc; border-bottom: 1px dashed var(--line);">
        <button class="calc-btn" style="flex:1; background:var(--ink-soft); font-size:12px; padding:10px;" onclick="exportCart()">Pobierz JSON</button>
        <button class="calc-btn" style="flex:1; background:var(--ink-soft); font-size:12px; padding:10px;" onclick="document.getElementById('importCartFile').click()">Wczytaj JSON</button>
        <input type="file" id="importCartFile" style="display:none" accept=".json" multiple onchange="importCart(event)">
      </div>

      <div class="cart-items" id="cartItems"></div>
      
      <details class="custom-item-details" id="customItemToggle">
        <summary><span>+ Dodaj ręcznie nową pozycję</span> <span style="font-size:16px;">▾</span></summary>
        <div class="custom-item-form">
          <div class="full-row"><label>Nazwa pozycji</label><input type="text" id="ciName" placeholder="np. Projekt graficzny / Baner..."></div>
          <div><label>Cena netto (zł)</label><input type="number" id="ciPrice" min="0" max="999999" placeholder="0.00" step="0.01"></div>
          <div><label>Waga (kg)</label><input type="number" id="ciWeight" min="0" max="999999" placeholder="0.0" step="0.1"></div>
          <button class="add-btn full-row" onclick="addCustomToCart()">Dodaj do zestawienia</button>
        </div>
      </details>

      <div class="shipping-selector">
        <label style="font-size:12px;font-weight:600;color:var(--ink-soft)">Wysyłka (automatycznie liczy paczki co 30 kg)</label>
        <select id="shippingSelect" onchange="localStorage.setItem('opShip', this.value); updateCart();">
          <option value="none" ${savedShip==='none'?'selected':''}>Brak wysyłki / Odbiór osobisty (0,00 zł)</option>
          <option value="dpd_std" ${savedShip==='dpd_std'?'selected':''}>DPD Standard (25,00 zł netto / paczka)</option>
          <option value="dpd_exp" ${savedShip==='dpd_exp'?'selected':''}>DPD Ekspres (32,00 zł netto / paczka)</option>
        </select>
        <div class="shipping-row">
          <span>Koszty dostawy netto:</span><span id="shippingCost">0,00 zł</span>
        </div>
        <div class="shipping-row" style="margin-top:4px;">
          <span></span><span class="brutto-text" id="shippingCostGross" style="margin-top:0;">brutto: 0,00 zł</span>
        </div>
      </div>

      <div class="cart-footer">
        <div class="cart-summary-row">
          <span>Szacowana waga całości:</span><span id="cartWeight" style="font-weight:600; color:var(--ink)">0.0 kg</span>
        </div>
        <div class="cart-summary-total">
          <span>Suma:</span>
          <div style="text-align:right;">
            <span id="cartTotal" style="display:block;">0,00 zł</span>
            <span id="cartTotalGross" style="display:block; font-size:13px; color:var(--ink-soft); font-weight:600; margin-top:4px;">brutto: 0,00 zł</span>
          </div>
        </div>
        <button class="calc-btn btn-danger" style="width:100%;padding:14px;font-size:14px;background:#c0392b;" onclick="clearCart()">Wyczyść obecną wycenę</button>
      </div>
    </div>
    <div id="undoToast" class="undo-toast">
      Wycena wyczyszczona. <button onclick="undoClearCart()">Cofnij operację</button>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', cartHTML);

  document.getElementById('floatingCart').addEventListener('click', () => {
    document.getElementById('cartPanel').classList.add('open');
  });
  
  document.getElementById('closeCart').addEventListener('click', () => {
    document.getElementById('cartPanel').classList.remove('open');
    editingItemId = null;
    updateCart();
  });

  updateCart();
}

window.addToCart = function(item) {
  const cart = getCart();
  cart.push({...item, id: Date.now()});
  saveCart(cart);
  updateCart();
  
  const badge = document.getElementById('cartBadge');
  badge.style.transform = 'scale(1.4)';
  setTimeout(() => badge.style.transform = 'scale(1)', 200);
  document.getElementById('cartPanel').classList.add('open');
}

window.removeFromCart = function(id) {
  let cart = getCart();
  cart = cart.filter(i => i.id !== id);
  saveCart(cart);
  if(editingItemId === id) editingItemId = null;
  updateCart();
}

window.saveAndToggleEdit = function(id) {
  if (editingItemId === id) {
    const wInput = document.getElementById(`edit-w-${id}`);
    const pInput = document.getElementById(`edit-p-${id}`);
    if (wInput && pInput) {
      let cart = getCart();
      const item = cart.find(i => i.id === id);
      if (item) {
        item.weight = parseFloat(wInput.value.replace(',','.')) || 0;
        item.price = parseFloat(pInput.value.replace(',','.')) || 0;
        saveCart(cart);
      }
    }
    editingItemId = null;
  } else {
    editingItemId = id;
  }
  updateCart();
}

window.addCustomToCart = function() {
  const nameInput = document.getElementById('ciName');
  const priceInput = document.getElementById('ciPrice');
  const weightInput = document.getElementById('ciWeight');

  const name = nameInput.value || 'Własna pozycja zlecenia';
  const price = parseFloat(priceInput.value) || 0;
  const weight = parseFloat(weightInput.value) || 0;

  if (price < 0 || weight < 0) {
    alert("Wartości nie mogą być ujemne!");
    return;
  }

  addToCart({ title: name, desc: 'Dodano ręcznie', price: price, weight: weight });
  
  nameInput.value = '';
  priceInput.value = '';
  weightInput.value = '';
  document.getElementById('customItemToggle').open = false;
}

window.clearCart = function() {
  if (confirm('Wyczyścić całą obecną wycenę? (Możesz również wcześniej zapisać ją na dysku)')) {
    lastCartState = localStorage.getItem('opCart');
    localStorage.removeItem('opCart');
    updateCart();
    
    const toast = document.getElementById('undoToast');
    if(toast) {
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 6000);
    }
  }
};

window.undoClearCart = function() {
  if (lastCartState) {
    localStorage.setItem('opCart', lastCartState);
    lastCartState = null;
    updateCart();
    document.getElementById('undoToast').classList.remove('show');
  }
};

// ============================================================
// EKSPORT Z META-DANYMI
// ============================================================

window.exportCart = function() {
  const cart = JSON.parse(localStorage.getItem('opCart') || '[]');
  
  let metadata = JSON.parse(localStorage.getItem('opCartMeta') || 'null');
  
  if (!metadata || !metadata.client || !metadata.date) {
    showExportModal(cart);
    return;
  }
  
  doExport(cart, metadata);
};

function doExport(cart, metadata) {
  const data = {
    metadata: metadata,
    items: cart,
    exportedAt: new Date().toISOString(),
    version: '1.0'
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = metadata.date.replace(/-/g, '');
  a.href = url;
  a.download = `Wycena_${metadata.client}_${dateStr}.json`;
  a.click();
  URL.revokeObjectURL(url);
  
  localStorage.setItem('opCartMeta', JSON.stringify(metadata));
}

function showExportModal(cart) {
  const oldModal = document.getElementById('exportModal');
  if (oldModal) oldModal.remove();
  
  const today = new Date().toISOString().slice(0,10);
  const savedMeta = JSON.parse(localStorage.getItem('opCartMeta') || 'null');
  
  const modal = document.createElement('div');
  modal.id = 'exportModal';
  modal.className = 'modal-overlay active';
  modal.innerHTML = `
    <div class="modal-box" style="min-height:380px; height:auto; max-height:85vh;">
      <div class="modal-header">
        <h3>Zapisz wycenę</h3>
        <button class="modal-close" onclick="closeExportModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div class="field">
          <label>Nazwa klienta / projektu *</label>
          <input type="text" id="exportClient" value="${savedMeta?.client || ''}" placeholder="np. ABC Sp. z o.o." style="width:100%;">
        </div>
        <div class="field">
          <label>Data wyceny</label>
          <input type="date" id="exportDate" value="${savedMeta?.date || today}" style="width:100%;">
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>Notatka (opcjonalnie)</label>
          <input type="text" id="exportNote" value="${savedMeta?.note || ''}" placeholder="np. Wersja 2, po korekcie..." style="width:100%;">
        </div>
        <div style="margin-top:16px; font-size:13px; color:var(--ink-soft);">
          <strong>Pozycje w wycenie:</strong> ${cart.length}
        </div>
      </div>
      <div class="modal-footer">
        <button class="calc-btn" style="background:var(--ink-soft); padding:12px 28px; font-size:14px;" onclick="closeExportModal()">Anuluj</button>
        <button class="calc-btn" style="padding:12px 28px; font-size:14px;" onclick="confirmExport()">Pobierz JSON</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  
  setTimeout(() => document.getElementById('exportClient').focus(), 100);
}

window.closeExportModal = function() {
  const modal = document.getElementById('exportModal');
  if (modal) modal.remove();
};

window.confirmExport = function() {
  const client = document.getElementById('exportClient').value.trim();
  const date = document.getElementById('exportDate').value;
  const note = document.getElementById('exportNote').value.trim();
  
  if (!client) {
    alert('Proszę podać nazwę klienta.');
    document.getElementById('exportClient').focus();
    return;
  }
  
  const cart = JSON.parse(localStorage.getItem('opCart') || '[]');
  const metadata = { client, date, note };
  
  localStorage.setItem('opCartMeta', JSON.stringify(metadata));
  closeExportModal();
  doExport(cart, metadata);
};

// ============================================================
// IMPORT - TYLKO 1 PLIK DLA KOSZYKA
// ============================================================

window.importCart = function(event) {
  const files = event.target.files;
  if (!files || files.length === 0) return;
  
  // Dla koszyka - tylko 1 plik
  if (files.length > 1) {
    alert('Dla zestawienia możesz wczytać tylko 1 plik. Jeśli chcesz porównać wiele wycen, użyj Porównywarki.');
    event.target.value = '';
    return;
  }
  
  const file = files[0];
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      let items = [];
      let metadata = null;
      
      if (data.metadata && data.items) {
        metadata = data.metadata;
        items = data.items;
      } else if (Array.isArray(data)) {
        items = data;
        metadata = {
          client: file.name.replace('.json', ''),
          date: new Date().toISOString().slice(0,10),
          note: 'Zaimportowano ze starego formatu'
        };
      } else {
        throw new Error('Nieprawidłowy format pliku');
      }
      
      // Zapisz meta-dane
      if (metadata) {
        localStorage.setItem('opCartMeta', JSON.stringify(metadata));
      }
      
      // Zapisz pozycje
      const current = getCart();
      if (current.length > 0 && !confirm("Dołączyć zaimportowane pozycje do obecnego zestawienia? (Anuluj = Nadpisz)")) {
        saveCart(items);
      } else {
        saveCart([...current, ...items]);
      }
      
      updateCart();
      document.getElementById('cartPanel').classList.add('open');
      
    } catch(err) {
      alert("Błąd odczytu pliku: " + file.name + "\n" + err.message);
    }
  };
  reader.readAsText(file);
  event.target.value = '';
};

function showImportModal(quotes) {
  const oldModal = document.getElementById('importModal');
  if (oldModal) oldModal.remove();
  
  // Ustaw domyślny zakres dat (ostatnie 30 dni)
  const today = new Date();
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const modal = document.createElement('div');
  modal.id = 'importModal';
  modal.className = 'modal-overlay active';
  modal.innerHTML = `
    <div class="modal-box" style="min-height:450px; height:auto; max-height:85vh;">
      <div class="modal-header">
        <h3>Wczytane wyceny (${quotes.length})</h3>
        <button class="modal-close" onclick="closeImportModal()">&times;</button>
      </div>
      <div class="modal-body">
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
          <input type="text" class="search-input" id="quoteSearch" placeholder="Szukaj po kliencie, dacie lub nazwie pliku..." style="flex:2; min-width:150px; margin-bottom:0;" oninput="filterQuoteList()">
          <input type="date" id="dateFrom" value="${thirtyDaysAgo.toISOString().slice(0,10)}" style="flex:1; min-width:120px; height:43px; padding:8px 12px; border:1.5px solid var(--line); border-radius:0; font-family:inherit; font-size:13px;" onchange="filterQuoteList()">
          <input type="date" id="dateTo" value="${today.toISOString().slice(0,10)}" style="flex:1; min-width:120px; height:43px; padding:8px 12px; border:1.5px solid var(--line); border-radius:0; font-family:inherit; font-size:13px;" onchange="filterQuoteList()">
          <button class="calc-btn" style="background:var(--ink-soft); padding:0 16px; font-size:12px; white-space:nowrap;" onclick="document.getElementById('dateFrom').value='';document.getElementById('dateTo').value='';filterQuoteList();">Wyczyść filtr</button>
        </div>
        <div id="quoteList" style="min-height:200px;">
          ${quotes.map(q => `
            <div class="quote-list-item" data-id="${q.id}" onclick="selectQuote(${q.id})" style="border-color: var(--green); opacity: 1;" data-date="${q.fileDate.toISOString()}">
              <div>
                <div class="ql-name">${q.metadata.client || 'Brak nazwy'}</div>
                <div class="ql-meta">${q.metadata.date || 'Brak daty'} ${q.metadata.note ? '· ' + q.metadata.note : ''}</div>
                <div class="ql-meta" style="font-size:10px;color:#999;">${q.fileName} · ${q.items.length} pozycji · ${q.fileDate.toLocaleDateString()}</div>
              </div>
              <div class="ql-price">${q.totalNetto.toFixed(2).replace('.',',')} zł</div>
            </div>
          `).join('')}
        </div>
        <div style="margin-top:12px; font-size:12px; color:var(--ink-soft);">
          <span id="selectedImportCount">${quotes.length}</span> wycen zaznaczonych. Kliknij na wycenę, aby odznaczyć.
        </div>
      </div>
      <div class="modal-footer">
        <button class="calc-btn btn-danger" style="background:#c0392b; padding:12px 28px; font-size:14px;" onclick="closeImportModal()">Anuluj</button>
        <button class="calc-btn" style="padding:12px 28px; font-size:14px;" onclick="confirmImportQuotes()">Wczytaj zaznaczone</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  
  window._importQuotes = quotes;
  window._selectedImportQuotes = quotes.map(q => q.id);
  updateImportSelectedCount();
}

window.closeImportModal = function() {
  const modal = document.getElementById('importModal');
  if (modal) modal.remove();
  window._importQuotes = null;
  window._selectedImportQuotes = null;
};

window.filterQuoteList = function() {
  const search = document.getElementById('quoteSearch').value.toLowerCase();
  const dateFrom = document.getElementById('dateFrom').value;
  const dateTo = document.getElementById('dateTo').value;
  const items = document.querySelectorAll('#quoteList .quote-list-item');
  let visibleCount = 0;
  
  items.forEach(el => {
    const text = el.textContent.toLowerCase();
    const date = el.dataset.date;
    let show = true;
    
    if (search && !text.includes(search)) show = false;
    
    if (dateFrom && date) {
      const d = new Date(date);
      const from = new Date(dateFrom);
      if (d < from) show = false;
    }
    if (dateTo && date) {
      const d = new Date(date);
      const to = new Date(dateTo);
      to.setHours(23,59,59,999);
      if (d > to) show = false;
    }
    
    el.style.display = show ? 'flex' : 'none';
    if (show) visibleCount++;
  });
  
  // Aktualizuj licznik widocznych
  const countEl = document.getElementById('selectedImportCount');
  if (countEl) {
    const selected = window._selectedImportQuotes?.length || 0;
    countEl.textContent = selected + ' / ' + visibleCount;
  }
};

window.selectQuote = function(id) {
  const el = document.querySelector(`#quoteList .quote-list-item[data-id="${id}"]`);
  if (!el) return;
  
  const idx = window._selectedImportQuotes.indexOf(id);
  if (idx > -1) {
    window._selectedImportQuotes.splice(idx, 1);
    el.style.borderColor = 'var(--line)';
    el.style.opacity = '0.5';
  } else {
    window._selectedImportQuotes.push(id);
    el.style.borderColor = 'var(--green)';
    el.style.opacity = '1';
  }
  updateImportSelectedCount();
};

function updateImportSelectedCount() {
  const el = document.getElementById('selectedImportCount');
  if (el) {
    const total = document.querySelectorAll('#quoteList .quote-list-item').length;
    const visible = document.querySelectorAll('#quoteList .quote-list-item[style*="display: flex"]').length;
    const selected = window._selectedImportQuotes?.length || 0;
    el.textContent = selected + ' / ' + visible;
  }
}

window.confirmImportQuotes = function() {
  if (!window._importQuotes || window._selectedImportQuotes.length === 0) {
    alert('Wybierz co najmniej jedną wycenę do zaimportowania.');
    return;
  }
  
  const selected = window._importQuotes.filter(q => window._selectedImportQuotes.includes(q.id));
  const allItems = [];
  
  selected.forEach(q => {
    allItems.push(...q.items.map(item => ({
      ...item,
      id: Date.now() + Math.random() * 10000 + allItems.length,
      _source: q.metadata.client || 'Import'
    })));
  });
  
  if (allItems.length === 0) {
    alert('Brak pozycji do zaimportowania.');
    return;
  }
  
  const current = getCart();
  if (current.length > 0 && !confirm("Dołączyć zaimportowane pozycje do obecnego zestawienia? (Anuluj = Nadpisz)")) {
    saveCart(allItems);
  } else {
    saveCart([...current, ...allItems]);
  }
  
  closeImportModal();
  updateCart();
  
  document.getElementById('cartPanel').classList.add('open');
};

// ============================================================
// AKTUALIZACJA KOSZYKA
// ============================================================

function updateCart() {
  const cart = getCart();
  const badge = document.getElementById('cartBadge');
  if(badge) badge.textContent = cart.length;
  const itemsContainer = document.getElementById('cartItems');
  
  if(!itemsContainer) return;
  
  let totalNetto = 0, weight = 0;

  if(cart.length === 0) {
    itemsContainer.innerHTML = '<div style="text-align:center;color:var(--ink-soft);margin-top:20px;font-size:14px">Brak pozycji w obecnej wycenie.</div>';
    document.getElementById('cartTotal').textContent = '0,00 zł netto';
    document.getElementById('cartTotalGross').textContent = 'brutto: 0,00 zł';
    document.getElementById('cartWeight').textContent = '0.0 kg';
    document.getElementById('shippingCost').textContent = '0,00 zł';
    document.getElementById('shippingCostGross').textContent = '';
    return;
  }

  itemsContainer.innerHTML = cart.map(item => {
    totalNetto += item.price || 0;
    weight += item.weight || 0;
    
    const priceNetto = item.price || 0;
    const priceBrutto = priceNetto * 1.23;
    const isEditing = editingItemId === item.id;
    
    return `
      <div class="cart-item ${isEditing ? 'is-editing' : ''}">
        <div class="cart-item-actions">
          <button class="edit-btn" onclick="saveAndToggleEdit(${item.id})">${isEditing ? 'ZAPISZ' : 'EDYTUJ'}</button>
          <button class="remove" onclick="removeFromCart(${item.id})" title="Usuń">&times;</button>
        </div>
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
        <div class="price-row">
          <div style="flex:1; display:flex; align-items:center; gap:4px;">
            <span class="static-val">${item.weight ? item.weight.toFixed(2) + ' kg' : '0.0 kg'}</span>
            <div class="edit-val" style="display:${isEditing ? 'flex' : 'none'}; align-items:center; gap:4px;">
              <input type="number" id="edit-w-${item.id}" class="edit-input w-input" value="${item.weight || 0}" step="0.1" max="999999" onkeypress="if(event.key==='Enter') saveAndToggleEdit(${item.id})" title="Edytuj wagę" style="width:80px;">
              <span>kg</span>
            </div>
          </div>
          <div style="text-align:right; flex:2;">
            <span class="static-val" style="color:var(--ink); font-weight:700;">${priceNetto > 0 ? priceNetto.toFixed(2).replace('.',',') + ' zł netto' : '0,00 zł netto'}</span>
            <div class="edit-val" style="display:${isEditing ? 'block' : 'none'};">
              <input type="number" id="edit-p-${item.id}" class="edit-input p-input" value="${priceNetto.toFixed(2)}" step="0.01" max="999999" onkeypress="if(event.key==='Enter') saveAndToggleEdit(${item.id})" title="Edytuj cenę" style="width:120px;"> <span>zł netto</span>
            </div>
            <span class="brutto-text">brutto: ${priceBrutto.toFixed(2).replace('.',',')} zł</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  const shipType = localStorage.getItem('opShip') || 'none';
  let packages = Math.ceil(weight / 30);
  if(packages === 0 && weight > 0) packages = 1;
  
  let shippingNetto = 0;
  if(shipType === 'dpd_std') shippingNetto = packages * 25;
  if(shipType === 'dpd_exp') shippingNetto = packages * 32;
  
  totalNetto += shippingNetto;
  const totalBrutto = totalNetto * 1.23;

  if (shippingNetto > 0) {
    document.getElementById('shippingCost').textContent = `+ ${shippingNetto.toFixed(2).replace('.',',')} zł netto (${packages} ${packages===1?'paczka':'paczek'})`;
    document.getElementById('shippingCostGross').textContent = `brutto: ${(shippingNetto * 1.23).toFixed(2).replace('.',',')} zł`;
  } else {
    document.getElementById('shippingCost').textContent = '0,00 zł';
    document.getElementById('shippingCostGross').textContent = '';
  }
  
  document.getElementById('cartTotal').textContent = totalNetto.toFixed(2).replace('.',',') + ' zł netto';
  document.getElementById('cartTotalGross').textContent = 'brutto: ' + totalBrutto.toFixed(2).replace('.',',') + ' zł';
  document.getElementById('cartWeight').textContent = weight.toFixed(2) + ' kg';
}

// ============================================================
// DODAWANIE DO PORÓWNYWARKI
// ============================================================

window.addToCompare = function() {
  const cart = getCart();
  if (cart.length === 0) {
    alert('Brak pozycji w zestawieniu do dodania do porównywarki.');
    return;
  }
  
  // Pobierz meta-dane
  const metadata = JSON.parse(localStorage.getItem('opCartMeta') || 'null');
  if (!metadata || !metadata.client) {
    alert('Najpierw zapisz wycenę (Pobierz JSON) aby nadać jej nazwę klienta.');
    return;
  }
  
  // Sprawdź czy już istnieje w porównywarce (przez localStorage)
  const compareData = JSON.parse(localStorage.getItem('opCompareItems') || '[]');
  const clientName = metadata.client;
  
  // Sprawdź czy już istnieje taka wycena
  const exists = compareData.some(item => item.metadata?.client === clientName && item.metadata?.date === metadata.date);
  if (exists) {
    alert(`Wycena "${clientName}" już istnieje w porównywarce.`);
    return;
  }
  
  // Dodaj do porównywarki
  compareData.push({
    id: Date.now() + Math.random() * 10000,
    fileName: `Wycena_${clientName}_${metadata.date.replace(/-/g,'')}.json`,
    metadata: metadata,
    items: cart.map(item => ({...item})),
    totalNetto: cart.reduce((sum, i) => sum + (i.price || 0), 0),
    totalWeight: cart.reduce((sum, i) => sum + (i.weight || 0), 0),
    fileDate: new Date()
  });
  
  localStorage.setItem('opCompareItems', JSON.stringify(compareData));
  alert(`✅ Wycena "${clientName}" została dodana do porównywarki.`);
  
  // Zapytaj czy otworzyć porównywarkę
  if (confirm('Czy chcesz otworzyć porównywarkę teraz?')) {
    window.location.href = 'porownywarka.html';
  }
};