import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as ExternalPlugin from "./.quartz/plugins"

const naturalNameCompare = (a: string, b: string) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })

ExternalPlugin.FolderPage({
  sort: (f1, f2) => {
    const f1IsFolder = f1.slug?.endsWith("/index") ?? false
    const f2IsFolder = f2.slug?.endsWith("/index") ?? false

    if (f1IsFolder && !f2IsFolder) return -1
    if (!f1IsFolder && f2IsFolder) return 1

    return naturalNameCompare(f1.frontmatter?.title ?? "", f2.frontmatter?.title ?? "")
  },
})


const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
