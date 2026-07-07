import { SafetyStrip } from '@fable/ui'

export function AppSafetyStrip() {
  return (
    <SafetyStrip>
      <p>
        This is a self-guided practice based on Image Rehearsal Therapy. It is not therapy and
        does not treat PTSD or any condition. If your nightmares follow trauma, it works best
        alongside — not instead of — professional care.
      </p>
      <p>
        If you're in crisis right now: in the US, call or text <strong>988</strong>. Elsewhere,
        find a local line at{' '}
        <a href="https://findahelpline.com" target="_blank" rel="noreferrer">
          findahelpline.com
        </a>
        .
      </p>
    </SafetyStrip>
  )
}
