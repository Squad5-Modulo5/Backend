// Node >= 25 removeu buffer.SlowBuffer, usado por buffer-equal-constant-time
// (dependência do jsonwebtoken). Este polyfill precisa ser importado antes de tudo.
import buffer from "node:buffer";

if (!buffer.SlowBuffer) {
    buffer.SlowBuffer = buffer.Buffer;
}
