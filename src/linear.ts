/** A PR comment, as far as this action reads it. */
export type PullComment = {
  performed_via_github_app?: { slug?: string } | null
  body?: string
}

/**
 * Whether a comment is the Linear app's link to a ticket.
 */
export function isLinearComment(comment: PullComment): boolean {
  return (
    comment.performed_via_github_app?.slug === 'linear' &&
    comment.body?.includes('href="http://linear.app/') === true
  )
}
