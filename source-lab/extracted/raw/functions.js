// Extracted 300 functions from Claude Code v2.1.337 JIT binary
// Source: .bun section extraction


// --- standInTrap (offset 2604026) ---
function standInTrap(...a) { return plain(apply(trap, handler, a)) };
        }

// --- capErr (offset 2609692) ---
function capErr(msg) {
        const e = new _Error(msg)
        _capSet.add(e)
        return e
      }
      function isCap(e) {
        try { return _capSet.has(e) } catch { return false }
      }   ] 
      function isStackEnd(e) {
        if (_isError === null || !_isError(e)) return false
        const said = _ownDescriptor(e, 'message')
        return said !== undefined && (said.value === '   |  ' || said.value === '   k  ] ) ')
      }
      function lost(e) {
        if (isCap(e)) throw e
        if (isStackEnd(e)) throw capErr(' 
  1} ')
      }

// --- isCap (offset 2609803) ---
function isCap(e) {
        try { return _capSet.has(e) } catch { return false }
      }   ] 
      function isStackEnd(e) {
        if (_isError === null || !_isError(e)) return false
        const said = _ownDescriptor(e, 'message')
        return said !== undefined && (said.value === '   |  ' || said.value === '   k  ] ) ')
      }
      function lost(e) {
        if (isCap(e)) throw e
        if (isStackEnd(e)) throw capErr(' 
  1} ')
      }

// --- isStackEnd (offset 2609907) ---
function isStackEnd(e) {
        if (_isError === null || !_isError(e)) return false
        const said = _ownDescriptor(e, 'message')
        return said !== undefined && (said.value === '   |  ' || said.value === '   k  ] ) ')
      }
      function lost(e) {
        if (isCap(e)) throw e
        if (isStackEnd(e)) throw capErr(' 
  1} ')
      }

// --- lost (offset 2610153) ---
function lost(e) {
        if (isCap(e)) throw e
        if (isStackEnd(e)) throw capErr(' 
  1} ')
      }

// --- code (offset 2635564) ---
function code(props, children) {
    const { source } = props ?? {}
    if (typeof source !== 'string') {
      throw new Error('JSX element <Code> needs source, a string (the code)')
    }
    if (children.length > 0) {
      throw new Error('JSX element <Code> is a leaf: it takes no children')
    }
    const codeProps = { source }
    for (const name of ['language', 'path', 'startLine', 'format', 'wrap']) {
      if (props[name] !== undefined) codeProps[name] = props[name]
    }
    return { type: 'Code', props: codeProps }
  }
  function markdown(props, children) {
    const { key, text, dimColor, onLinkPress, pressableLinks } = props ?? {}
    if (typeof text !== 'string') {
      throw new Error(
        'JSX element <Markdown> needs text, a string (the markdown)',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error('JSX element <Markdown> key is a non-empty string')
    }
    const named =
      key === undefined ? '<Markdown>' : '<Markdown key="' + key + '">'
    if (children.length > 0) {
      throw new Error(
        'JSX element ' + named + ' is a leaf: it takes no children (the ' +
          'markdown is its text prop)',
      )
    }
    if (dimColor !== undefined && typeof dimColor !== 'boolean') {
      throw new Error(
        'JSX element ' + named + ' dimColor is a boolean or absent',
      )
    }
    if (onLinkPress !== undefined && typeof onLinkPress !== 'function') {
      throw new Error(
        'JSX element ' + named + ' onLinkPress is a function or absent',
      )
    }
    if (onLinkPress !== undefined && key === undefined) {
      throw new Error(
        'JSX element <Markdown> with onLinkPress needs a key: its address, ' +
          'what e.element carries at ui.press',
      )
    }
    if (pressableLinks !== undefined && onLinkPress === undefined) {
      throw new Error(
        'JSX element ' + named + ' pressableLinks names the links ' +
          'onLinkPress answers; without onLinkPress no link is pressable',
      )
    }
    const isLinkList =
      pressableLinks === undefined ||
      (Array.isArray(pressableLinks) &&
        pressableLinks.every(href => typeof href === 'string' && href !== ''))
    if (!isLinkList) {
      throw new Error(
        'JSX element ' + named + ' pressableLinks is a list of hrefs ' +
          '(non-empty strings) or absent',
      )
    }
    const markdownProps = { text }
    if (key !== undefined) markdownProps.key = key
    if (dimColor !== undefined) markdownProps.dimColor = dimColor
    if (pressableLinks !== undefined) {
      markdownProps.pressableLinks = [...pressableLinks]
    }
    if (onLinkPress === undefined) {
      return { type: 'Markdown', props: markdownProps }
    }
    return {
      type: 'Markdown',
      props: markdownProps,
      press: { plugin: '', handle: ++pressCounter },
      onEvent: e => onLinkPress(e.link, e),
    }
  }
  function client(props, children) {
    const { module, key, props: data, width, height, flexGrow } = props ?? {}
    if (typeof module !== 'string' || module === '') {
      throw new Error(
        'JSX element <Client> needs module, a string literal: the path of ' +
          'the surface module that draws it, relative to this file ' +
          '("./board.tsx")',
      )
    }
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Client module="' + module + '"> needs a key: its ' +
          'address, what e.element carries at ui.message',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Client key="' + key + '"> is a leaf: it takes no ' +
          'children (the surface module draws its inside)',
      )
    }
    const clientProps = { key, module }
    if (data !== undefined) clientProps.props = data
    if (width !== undefined) clientProps.width = width
    if (height !== undefined) clientProps.height = height
    if (flexGrow !== undefined) clientProps.flexGrow = flexGrow
    if (autoFocusOf('Client', key, props)) clientProps.autoFocus = true
    return { type: 'Client', props: clientProps, client: { plugin: '' } }
  }
  function raster(props, children) {
    const { key, columns, rows, cells } = props ?? {}
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Raster> needs a key: its address, what $.ui.blit ' +
          'names to repaint it',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs columns and rows, ' +
          'whole numbers of terminal cells',
      )
    }
    if (typeof cells !== 'string') {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs cells, the base64 ' +
          'of columns * rows 12-byte cells (RasterProps)',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> is a leaf: it takes no ' +
          'children',
      )
    }
    return {
      type: 'Raster',
      props: { key, columns, rows, cells },
      raster: { plugin: '' },
    }
  }
  function image(props, children) {
    const { source, columns, rows, alt, key } = props ?? {}
    if (typeof source !== 'object' || source === null) {
      throw new Error(
        'JSX element <Image> needs source: { png } or { rgba, width, ' +
          'height } of base64 bytes, or { file, format } or { shm, ' +
          'format, width, height } the terminal reads (ImageSource)',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Image> needs columns and rows, whole numbers of ' +
          'terminal cells',
      )
    }
    if (typeof alt !== 'string') {
      throw new Error(
        'JSX element <Image> needs alt, a string drawn where the picture ' +
          'cannot be',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error(
        'JSX element <Image> key is a non-empty string, its address for ' +
          '$.ui.blit, or absent',
      )
    }
    if (children.length > 0) {
      throw new Error('JSX element <Image> is a leaf: it takes no children')
    }
    const imageProps =
      key === undefined
        ? { source, columns, rows, alt }
        : { key, source, columns, rows, alt }
    return { type: 'Image', props: imageProps, image: { plugin: '' } }
  }
  function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- markdown (offset 2636103) ---
function markdown(props, children) {
    const { key, text, dimColor, onLinkPress, pressableLinks } = props ?? {}
    if (typeof text !== 'string') {
      throw new Error(
        'JSX element <Markdown> needs text, a string (the markdown)',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error('JSX element <Markdown> key is a non-empty string')
    }
    const named =
      key === undefined ? '<Markdown>' : '<Markdown key="' + key + '">'
    if (children.length > 0) {
      throw new Error(
        'JSX element ' + named + ' is a leaf: it takes no children (the ' +
          'markdown is its text prop)',
      )
    }
    if (dimColor !== undefined && typeof dimColor !== 'boolean') {
      throw new Error(
        'JSX element ' + named + ' dimColor is a boolean or absent',
      )
    }
    if (onLinkPress !== undefined && typeof onLinkPress !== 'function') {
      throw new Error(
        'JSX element ' + named + ' onLinkPress is a function or absent',
      )
    }
    if (onLinkPress !== undefined && key === undefined) {
      throw new Error(
        'JSX element <Markdown> with onLinkPress needs a key: its address, ' +
          'what e.element carries at ui.press',
      )
    }
    if (pressableLinks !== undefined && onLinkPress === undefined) {
      throw new Error(
        'JSX element ' + named + ' pressableLinks names the links ' +
          'onLinkPress answers; without onLinkPress no link is pressable',
      )
    }
    const isLinkList =
      pressableLinks === undefined ||
      (Array.isArray(pressableLinks) &&
        pressableLinks.every(href => typeof href === 'string' && href !== ''))
    if (!isLinkList) {
      throw new Error(
        'JSX element ' + named + ' pressableLinks is a list of hrefs ' +
          '(non-empty strings) or absent',
      )
    }
    const markdownProps = { text }
    if (key !== undefined) markdownProps.key = key
    if (dimColor !== undefined) markdownProps.dimColor = dimColor
    if (pressableLinks !== undefined) {
      markdownProps.pressableLinks = [...pressableLinks]
    }
    if (onLinkPress === undefined) {
      return { type: 'Markdown', props: markdownProps }
    }
    return {
      type: 'Markdown',
      props: markdownProps,
      press: { plugin: '', handle: ++pressCounter },
      onEvent: e => onLinkPress(e.link, e),
    }
  }
  function client(props, children) {
    const { module, key, props: data, width, height, flexGrow } = props ?? {}
    if (typeof module !== 'string' || module === '') {
      throw new Error(
        'JSX element <Client> needs module, a string literal: the path of ' +
          'the surface module that draws it, relative to this file ' +
          '("./board.tsx")',
      )
    }
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Client module="' + module + '"> needs a key: its ' +
          'address, what e.element carries at ui.message',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Client key="' + key + '"> is a leaf: it takes no ' +
          'children (the surface module draws its inside)',
      )
    }
    const clientProps = { key, module }
    if (data !== undefined) clientProps.props = data
    if (width !== undefined) clientProps.width = width
    if (height !== undefined) clientProps.height = height
    if (flexGrow !== undefined) clientProps.flexGrow = flexGrow
    if (autoFocusOf('Client', key, props)) clientProps.autoFocus = true
    return { type: 'Client', props: clientProps, client: { plugin: '' } }
  }
  function raster(props, children) {
    const { key, columns, rows, cells } = props ?? {}
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Raster> needs a key: its address, what $.ui.blit ' +
          'names to repaint it',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs columns and rows, ' +
          'whole numbers of terminal cells',
      )
    }
    if (typeof cells !== 'string') {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs cells, the base64 ' +
          'of columns * rows 12-byte cells (RasterProps)',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> is a leaf: it takes no ' +
          'children',
      )
    }
    return {
      type: 'Raster',
      props: { key, columns, rows, cells },
      raster: { plugin: '' },
    }
  }
  function image(props, children) {
    const { source, columns, rows, alt, key } = props ?? {}
    if (typeof source !== 'object' || source === null) {
      throw new Error(
        'JSX element <Image> needs source: { png } or { rgba, width, ' +
          'height } of base64 bytes, or { file, format } or { shm, ' +
          'format, width, height } the terminal reads (ImageSource)',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Image> needs columns and rows, whole numbers of ' +
          'terminal cells',
      )
    }
    if (typeof alt !== 'string') {
      throw new Error(
        'JSX element <Image> needs alt, a string drawn where the picture ' +
          'cannot be',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error(
        'JSX element <Image> key is a non-empty string, its address for ' +
          '$.ui.blit, or absent',
      )
    }
    if (children.length > 0) {
      throw new Error('JSX element <Image> is a leaf: it takes no children')
    }
    const imageProps =
      key === undefined
        ? { source, columns, rows, alt }
        : { key, source, columns, rows, alt }
    return { type: 'Image', props: imageProps, image: { plugin: '' } }
  }
  function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- client (offset 2638500) ---
function client(props, children) {
    const { module, key, props: data, width, height, flexGrow } = props ?? {}
    if (typeof module !== 'string' || module === '') {
      throw new Error(
        'JSX element <Client> needs module, a string literal: the path of ' +
          'the surface module that draws it, relative to this file ' +
          '("./board.tsx")',
      )
    }
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Client module="' + module + '"> needs a key: its ' +
          'address, what e.element carries at ui.message',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Client key="' + key + '"> is a leaf: it takes no ' +
          'children (the surface module draws its inside)',
      )
    }
    const clientProps = { key, module }
    if (data !== undefined) clientProps.props = data
    if (width !== undefined) clientProps.width = width
    if (height !== undefined) clientProps.height = height
    if (flexGrow !== undefined) clientProps.flexGrow = flexGrow
    if (autoFocusOf('Client', key, props)) clientProps.autoFocus = true
    return { type: 'Client', props: clientProps, client: { plugin: '' } }
  }
  function raster(props, children) {
    const { key, columns, rows, cells } = props ?? {}
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Raster> needs a key: its address, what $.ui.blit ' +
          'names to repaint it',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs columns and rows, ' +
          'whole numbers of terminal cells',
      )
    }
    if (typeof cells !== 'string') {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs cells, the base64 ' +
          'of columns * rows 12-byte cells (RasterProps)',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> is a leaf: it takes no ' +
          'children',
      )
    }
    return {
      type: 'Raster',
      props: { key, columns, rows, cells },
      raster: { plugin: '' },
    }
  }
  function image(props, children) {
    const { source, columns, rows, alt, key } = props ?? {}
    if (typeof source !== 'object' || source === null) {
      throw new Error(
        'JSX element <Image> needs source: { png } or { rgba, width, ' +
          'height } of base64 bytes, or { file, format } or { shm, ' +
          'format, width, height } the terminal reads (ImageSource)',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Image> needs columns and rows, whole numbers of ' +
          'terminal cells',
      )
    }
    if (typeof alt !== 'string') {
      throw new Error(
        'JSX element <Image> needs alt, a string drawn where the picture ' +
          'cannot be',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error(
        'JSX element <Image> key is a non-empty string, its address for ' +
          '$.ui.blit, or absent',
      )
    }
    if (children.length > 0) {
      throw new Error('JSX element <Image> is a leaf: it takes no children')
    }
    const imageProps =
      key === undefined
        ? { source, columns, rows, alt }
        : { key, source, columns, rows, alt }
    return { type: 'Image', props: imageProps, image: { plugin: '' } }
  }
  function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- raster (offset 2639728) ---
function raster(props, children) {
    const { key, columns, rows, cells } = props ?? {}
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Raster> needs a key: its address, what $.ui.blit ' +
          'names to repaint it',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs columns and rows, ' +
          'whole numbers of terminal cells',
      )
    }
    if (typeof cells !== 'string') {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs cells, the base64 ' +
          'of columns * rows 12-byte cells (RasterProps)',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> is a leaf: it takes no ' +
          'children',
      )
    }
    return {
      type: 'Raster',
      props: { key, columns, rows, cells },
      raster: { plugin: '' },
    }
  }
  function image(props, children) {
    const { source, columns, rows, alt, key } = props ?? {}
    if (typeof source !== 'object' || source === null) {
      throw new Error(
        'JSX element <Image> needs source: { png } or { rgba, width, ' +
          'height } of base64 bytes, or { file, format } or { shm, ' +
          'format, width, height } the terminal reads (ImageSource)',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Image> needs columns and rows, whole numbers of ' +
          'terminal cells',
      )
    }
    if (typeof alt !== 'string') {
      throw new Error(
        'JSX element <Image> needs alt, a string drawn where the picture ' +
          'cannot be',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error(
        'JSX element <Image> key is a non-empty string, its address for ' +
          '$.ui.blit, or absent',
      )
    }
    if (children.length > 0) {
      throw new Error('JSX element <Image> is a leaf: it takes no children')
    }
    const imageProps =
      key === undefined
        ? { source, columns, rows, alt }
        : { key, source, columns, rows, alt }
    return { type: 'Image', props: imageProps, image: { plugin: '' } }
  }
  function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- image (offset 2640729) ---
function image(props, children) {
    const { source, columns, rows, alt, key } = props ?? {}
    if (typeof source !== 'object' || source === null) {
      throw new Error(
        'JSX element <Image> needs source: { png } or { rgba, width, ' +
          'height } of base64 bytes, or { file, format } or { shm, ' +
          'format, width, height } the terminal reads (ImageSource)',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Image> needs columns and rows, whole numbers of ' +
          'terminal cells',
      )
    }
    if (typeof alt !== 'string') {
      throw new Error(
        'JSX element <Image> needs alt, a string drawn where the picture ' +
          'cannot be',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error(
        'JSX element <Image> key is a non-empty string, its address for ' +
          '$.ui.blit, or absent',
      )
    }
    if (children.length > 0) {
      throw new Error('JSX element <Image> is a leaf: it takes no children')
    }
    const imageProps =
      key === undefined
        ? { source, columns, rows, alt }
        : { key, source, columns, rows, alt }
    return { type: 'Image', props: imageProps, image: { plugin: '' } }
  }
  function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- link (offset 2642051) ---
function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- h (offset 2642567) ---
function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- hasInstance (offset 2746351) ---
function hasInstance(value) {
      if (this !== Error) return ordinary.call(this, value)
      try {
        if (ordinary.call(Error, value)) return true
      } catch {}
      try {
        return isError(value) === true
      } catch {
        return false
      }
    },
  }

// --- Module (offset 2750428) ---
function Module(bytes) {
    throw refusal('new WebAssembly.Module')
  }
  const calls = {
    async compile(bytes) {
      throw refusal('WebAssembly.compile')
    },
    // Instantiated in the call itself, so a start function runs on the
    // caller's own stack, under its name.
    async instantiate(source, imports = undefined) {
      if (!compiled.has(source)) {
        throw refusal('WebAssembly.instantiate over anything but a module')
      }
      return new Instance(source, imports)
    },
    // True for what $.wasm.compile would take, so feature detection is told
    // there are no threads.
    validate(bytes) {
      const view = over(
        bytes,
        'WebAssembly.validate takes an ArrayBuffer or a view of one',
      )
      if (!isWithinCap(view)) return false
      const own = copied(view)
      if (!apply(realValidate, undefined, [own])) return false
      try {
        return isRefused(own) === false
      } catch {
        throw new Range('Maximum call stack size exceeded.')
      }
    },
  }

  // -- Memory, never shared: each key is asked once, and what the real
  // constructor reads is ours and holds no `shared`.
  const MEMORY_KEYS = freeze(['address', 'initial', 'minimum', 'maximum'])
  function Memory(descriptor) {
    if (new.target === undefined) {
      throw new Mistake("WebAssembly.Memory is called with 'new'")
    }
    if (!isObject(descriptor)) {
      throw new Mistake('WebAssembly.Memory takes a descriptor object')
    }
    const read = { __proto__: null }
    for (let at = 0; at < MEMORY_KEYS.length; at += 1) {
      const value = descriptor[MEMORY_KEYS[at]]
      if (value !== undefined) read[MEMORY_KEYS[at]] = value
    }
    if (descriptor.shared) {
      throw new Mistake('WebAssembly.Memory is never shared in a hooks module')
    }
    const made = new RealMemory(read)
    const parent = new.target.prototype
    if (isObject(parent)) setParent(made, parent)
    return made
  }

  const standIn = (stand, Real) => {
    define(stand, 'prototype', { value: Real.prototype, writable: false })
    define(Real.prototype, 'constructor', { value: stand })
    return stand
  }
  for (const name of ['customSections', 'exports', 'imports']) {
    define(Module, name, describe(RealModule, name))
  }

  // An heir of an error kind may still write its own name and message, as
  // an heir of the hardened ones may.
  const ERRORS = ['CompileError', 'LinkError', 'RuntimeError', 'SuspendError']
  const overridable = (holder, key) => {
    const { value, enumerable } = describe(holder, key)
    define(holder, key, {
      get: freeze(function () { return value }),
      set: freeze(function (written) {
        if (this === holder) return
        define(this, key, {
          value: written, writable: true, enumerable: true, configurable: true,
        })
      }),
      enumerable,
      configurable: true,
    })
  }
  for (const name of ERRORS) {
    if (real[name] === undefined) continue
    for (const key of ['name', 'message', 'constructor']) {
      overridable(real[name].prototype, key)
    }
  }

  const KEPT = [
    'Instance', 'Table', 'Global', 'Tag', 'Exception', 'JSTag', 'Suspending',
    'promising', ...ERRORS,
  ]
  const members = {
    __proto__: null,
    Module: standIn(Module, RealModule),
    Memory: standIn(Memory, RealMemory),
    ...calls,
  }
  for (const name of KEPT) members[name] = real[name]
  // A member, its prototype, and every function either holds.
  const frozen = holder => {
    for (const key of Reflect.ownKeys(holder)) {
      const { value, get, set } = describe(holder, key)
      for (const held of [value, get, set]) {
        if (typeof held === 'function') freeze(held)
      }
    }
    return freeze(holder)
  }
  const reduced = {}
  for (const name of Object.keys(members)) {
    const member = members[name]
    if (member === undefined) continue
    const own = describe(member, 'prototype')?.value
    if (isObject(own)) frozen(own)
    define(reduced, name, {
      value: frozen(member),
      enumerable: describe(real, name).enumerable,
    })
  }
  define(reduced, Symbol.toStringTag, { value: 'WebAssembly' })
  define(globalThis, 'WebAssembly', {
    value: freeze(reduced),
    writable: true,
    enumerable: false,
    configurable: true,
  })

  return freeze({
    __proto__: null,
    copyOf: source => {
      const view = over(
        source,
        '$.wasm.compile takes a literal path, or bytes as an ArrayBuffer or ' +
          'a view of one',
      )
      if (!isWithinCap(view)) {
        throw new Range('$.wasm.compile takes at most   ?  bytes')
      }
      return copied(view)
    },
    compile: async bytes => {
      const made = await apply(realCompile, undefined, [bytes])
      compiled.add(made)
      return made
    },
  })
}

// --- Memory (offset 2751668) ---
function Memory(descriptor) {
    if (new.target === undefined) {
      throw new Mistake("WebAssembly.Memory is called with 'new'")
    }
    if (!isObject(descriptor)) {
      throw new Mistake('WebAssembly.Memory takes a descriptor object')
    }
    const read = { __proto__: null }
    for (let at = 0; at < MEMORY_KEYS.length; at += 1) {
      const value = descriptor[MEMORY_KEYS[at]]
      if (value !== undefined) read[MEMORY_KEYS[at]] = value
    }
    if (descriptor.shared) {
      throw new Mistake('WebAssembly.Memory is never shared in a hooks module')
    }
    const made = new RealMemory(read)
    const parent = new.target.prototype
    if (isObject(parent)) setParent(made, parent)
    return made
  }

  const standIn = (stand, Real) => {
    define(stand, 'prototype', { value: Real.prototype, writable: false })
    define(Real.prototype, 'constructor', { value: stand })
    return stand
  }
  for (const name of ['customSections', 'exports', 'imports']) {
    define(Module, name, describe(RealModule, name))
  }

  // An heir of an error kind may still write its own name and message, as
  // an heir of the hardened ones may.
  const ERRORS = ['CompileError', 'LinkError', 'RuntimeError', 'SuspendError']
  const overridable = (holder, key) => {
    const { value, enumerable } = describe(holder, key)
    define(holder, key, {
      get: freeze(function () { return value }),
      set: freeze(function (written) {
        if (this === holder) return
        define(this, key, {
          value: written, writable: true, enumerable: true, configurable: true,
        })
      }),
      enumerable,
      configurable: true,
    })
  }
  for (const name of ERRORS) {
    if (real[name] === undefined) continue
    for (const key of ['name', 'message', 'constructor']) {
      overridable(real[name].prototype, key)
    }
  }

  const KEPT = [
    'Instance', 'Table', 'Global', 'Tag', 'Exception', 'JSTag', 'Suspending',
    'promising', ...ERRORS,
  ]
  const members = {
    __proto__: null,
    Module: standIn(Module, RealModule),
    Memory: standIn(Memory, RealMemory),
    ...calls,
  }
  for (const name of KEPT) members[name] = real[name]
  // A member, its prototype, and every function either holds.
  const frozen = holder => {
    for (const key of Reflect.ownKeys(holder)) {
      const { value, get, set } = describe(holder, key)
      for (const held of [value, get, set]) {
        if (typeof held === 'function') freeze(held)
      }
    }
    return freeze(holder)
  }
  const reduced = {}
  for (const name of Object.keys(members)) {
    const member = members[name]
    if (member === undefined) continue
    const own = describe(member, 'prototype')?.value
    if (isObject(own)) frozen(own)
    define(reduced, name, {
      value: frozen(member),
      enumerable: describe(real, name).enumerable,
    })
  }
  define(reduced, Symbol.toStringTag, { value: 'WebAssembly' })
  define(globalThis, 'WebAssembly', {
    value: freeze(reduced),
    writable: true,
    enumerable: false,
    configurable: true,
  })

  return freeze({
    __proto__: null,
    copyOf: source => {
      const view = over(
        source,
        '$.wasm.compile takes a literal path, or bytes as an ArrayBuffer or ' +
          'a view of one',
      )
      if (!isWithinCap(view)) {
        throw new Range('$.wasm.compile takes at most   ?  bytes')
      }
      return copied(view)
    },
    compile: async bytes => {
      const made = await apply(realCompile, undefined, [bytes])
      compiled.add(made)
      return made
    },
  })
}

// --- act (offset 3146891) ---
function act(id, instance, kind, payload) {
    switch (kind) {
      case 'render': {
        instance.scheduled = false
        const render = instance.fn
        return exportTree(
          instance,
          heard(id, render(instance.props, instance.surface)),
        )
      }
      case 'pointer': {
        const listener = instance.pointer
        if (listener !== null) heard(id, listener(payload))
        return undefined
      }
      case 'key': {
        const listener = instance.key
        if (listener !== null) heard(id, listener(payload))
        return undefined
      }
      case 'tick': {
        const fn = instance.timers.get(payload)
        if (fn !== undefined) heard(id, fn())
        return undefined
      }
      case 'held': {
        const fn = instance.held.get(payload.handle)
        if (fn !== undefined) heard(id, fn(payload.event))
        return undefined
      }
      default:
        return fail('unknown surface call ' + kind)
    }
  }

  return freeze({
    __proto__: null,
    mount: (id, fn, props) => {
      if (typeof fn !== 'function') {
        fail('the surface module export is not a function', _TypeError)
      }
      const instance = {
        fn, props, state: undefined, columns: 0, rows: 0, scheduled: false,
        told: [], beneath: freeze([]),
        pointer: null, key: null, timers: new _Map(), surface: null,
        held: new _Map(), heldCounter: 0, isWindowFocused: true,
        isMotionReduced: false,
      }
      instance.surface = surfaceOf(id, instance)
      instances.set(id, instance)
    },
    setProps: (id, props) => { instanceOf(id).props = props },
    // A desktop frame shipped before this never calls it, and reads none.
    setBeneath: (id, beneath) => {
      const instance = instanceOf(id)
      instance.told = beneath
      cutBeneath(instance)
    },
    resize: (id, columns, rows) => {
      const instance = instanceOf(id)
      instance.columns = columns
      instance.rows = rows
      cutBeneath(instance)
    },
    // A desktop frame shipped before this never calls it, and reads true.
    setWindowFocused: (id, isFocused) => {
      instanceOf(id).isWindowFocused = isFocused
    },
    // Likewise, and reads false.
    setMotionReduced: (id, isReduced) => {
      instanceOf(id).isMotionReduced = isReduced
    },
    stage: (id, kind, payload) => {
      const instance = instanceOf(id)
      pending = () => act(id, instance, kind, payload)
    },
    // The closures exportTree held for elements a redraw retired.
    dropHeld: (id, handles) => {
      const instance = instances.get(id)
      if (instance === undefined) return
      for (let i = 0; i < handles.length; i++) instance.held.delete(handles[i])
    },
    hasListener: (id, kind) => {
      const instance = instances.get(id)
      if (instance === undefined) return false
      const listener = kind === 'pointer' ? instance.pointer : instance.key
      return listener !== null
    },
    unmount: id => {
      const instance = instances.get(id)
      if (instance === undefined) return
      instances.delete(id)
      instance.timers.clear()
      instance.held.clear()
      instance.pointer = null
      instance.key = null
    },
  })
}

// --- act (offset 3153147) ---
function act(id, instance, kind, payload) {
    switch (kind) {
      case 'render': {
        instance.scheduled = false
        const render = instance.fn
        return exportTree(
          instance,
          heard(id, render(instance.props, instance.surface)),
        )
      }
      case 'pointer': {
        const listener = instance.pointer
        if (listener !== null) heard(id, listener(payload))
        return undefined
      }
      case 'key': {
        const listener = instance.key
        if (listener !== null) heard(id, listener(payload))
        return undefined
      }
      case 'tick': {
        const fn = instance.timers.get(payload)
        if (fn !== undefined) heard(id, fn())
        return undefined
      }
      case 'held': {
        const fn = instance.held.get(payload.handle)
        if (fn !== undefined) heard(id, fn(payload.event))
        return undefined
      }
      default:
        return fail('unknown surface call ' + kind)
    }
  }

  return freeze({
    __proto__: null,
    mount: (id, fn, props) => {
      if (typeof fn !== 'function') {
        fail('the surface module export is not a function', _TypeError)
      }
      const instance = {
        fn, props, state: undefined, columns: 0, rows: 0, scheduled: false,
        told: [], beneath: freeze([]),
        pointer: null, key: null, timers: new _Map(), surface: null,
        held: new _Map(), heldCounter: 0, isWindowFocused: true,
        isMotionReduced: false,
      }
      instance.surface = surfaceOf(id, instance)
      instances.set(id, instance)
    },
    setProps: (id, props) => { instanceOf(id).props = props },
    // A desktop frame shipped before this never calls it, and reads none.
    setBeneath: (id, beneath) => {
      const instance = instanceOf(id)
      instance.told = beneath
      cutBeneath(instance)
    },
    resize: (id, columns, rows) => {
      const instance = instanceOf(id)
      instance.columns = columns
      instance.rows = rows
      cutBeneath(instance)
    },
    // A desktop frame shipped before this never calls it, and reads true.
    setWindowFocused: (id, isFocused) => {
      instanceOf(id).isWindowFocused = isFocused
    },
    // Likewise, and reads false.
    setMotionReduced: (id, isReduced) => {
      instanceOf(id).isMotionReduced = isReduced
    },
    stage: (id, kind, payload) => {
      const instance = instanceOf(id)
      pending = () => act(id, instance, kind, payload)
    },
    // The closures exportTree held for elements a redraw retired.
    dropHeld: (id, handles) => {
      const instance = instances.get(id)
      if (instance === undefined) return
      for (let i = 0; i < handles.length; i++) instance.held.delete(handles[i])
    },
    hasListener: (id, kind) => {
      const instance = instances.get(id)
      if (instance === undefined) return false
      const listener = kind === 'pointer' ? instance.pointer : instance.key
      return listener !== null
    },
    unmount: id => {
      const instance = instances.get(id)
      if (instance === undefined) return
      instances.delete(id)
      instance.timers.clear()
      instance.held.clear()
      instance.pointer = null
      instance.key = null
    },
  })
}

// --- register (offset 7438373) ---
function register(on, options) {...})     D the default export  !  Ա  is re-exported from another file   [  7c  is not exported here by name; what `export *` re-exports from another file is not followed      no export named D    U Cannot destructure property 'functions' from null or undefined valueD    is something other than a function declared at the top of this file5  $J  is exported as something other than a const function   P     is exported as something other than a function declared at the top of this file   L  ") is assigned to elsewhere    G C holderCalls    \  holderFiles 	  r callSites      Ij registeredCommands      unreadCommands      unnamedCommands      framedCommands     tF registeredAliases        unreadRegisters 	  R namesRead   	  g wasmCalls      u  urlCalls
  @ stateReads     S'6 stateWrites 	  o stateKept   
  p,J stateCalls     E% libraryCalls   X E stateConsts    B exportsRead    7 exportsOpen     % lowest     /ԋ exportsUnderWay    â exportsHeld     exportSteps 
   5 ownExports       exportTables    holderNames A  y Cannot destructure property 'refuse' from null or undefined value   1  N "arguments" is read inside a function that holds       SW  is passed into a rest parameter    the parameter that receives    k 7  is not a plain name      argumentsRead        onParam =   K Cannot destructure property 'fn' from null or undefined value   B  	 Cannot destructure property 'scanned' from null or undefined value     "  " is declared again (shadowed)  g  A  " is used other than as a call or an argument to a function of the module's own (bound, spread or read) {  6 " is passed to something other than a function named at the top of this file or imported from one of the module's own files ,     " is passed in a call with a spread argument
  I l the callee     0, onName     J callerPosition     vi ("     q ") is registered twice     #  without a matcher       ; the first is at      xI  the hook   a engineCreate#  5Լ () is called with a spread argument 6  }] () takes (event, hook) or (event, matcher, hook); got      Q   argument(s)   U the event name passed to       $i () is not a string literal  #  z, () takes (event, hook); got no hook    E( quasis     >| cooked  -  ޠ  is not a function literal or the name of one        on "        " is not an async generator:    j  <Z  streams, so it takes async function* ($, e, next) { ... }, which yields the chunks and returns the result  A  $ " is an async generator: only a streaming event named as itself (   6  u  ) takes one; this pattern takes ($, e, next) => result  ]  e  is read for something other than .catch; a registration has .catch(handler) and nothing else   #    .catch is read without being called c  5 .catch(): an engine.create hook has no budget and its failure fails the load; .catch does not apply )  %f .catch() is called with a spread argument        .catch() takes (handler); got      e= the .catch handler  J  > .catch(...) is followed by another member; a registration takes one .catch     B/ .catch()@     Cannot destructure property 'endOf' from null or undefined value    the value of      %@V  is kept (assigned, passed, read, or returned from a nested function); it takes .catch(handler) where it is called and nothing else     LogicalExpression         UnaryExpression G  07 Cannot destructure property 'engineCreate' from null or undefined value .    "arguments" is read inside a hook (it holds $)  V  d the first parameter of a hook ($) is not a plain name (a pattern, a rest or a default)  D  2  a hook takes $, e or next into a rest parameter (it would hold next)    O< takesNoNext     dollar  )  b a parameter of a hook has a default value   G   3m the third parameter of an engine.create hook (next) is not a plain name K  . " (the continuation) is declared again (shadowed); rename the inner binding    3  a computed member access on "      ~Qu " (it may reach next.to)E   " is passed on or bound inside an engine.create hook (its value is $)   \   " (the hook's next) is bound to another name; next.to is reached only on the hook's own next_   " (the hook's next) is assigned to another name; next.to is reached only on the hook's own next .  | " (which holds $) is declared again (shadowed)  E  T  Cannot destructure property 'functionOf' from null or undefined value       the state library's    4D  takes a source the scan can read: a reference whose plugin and key (a gate's id too) are string literals, or what atom, memberOf or derive (imported from "claude-code") made of one, written there or in a const of this file, so the values a module reads and writes can be listed     C followedA  x?  Cannot destructure property 'callee' from null or undefined value   C   Cannot destructure property 'followed' from null or undefined value 
     the const      y , read as the reference of a $. ,     call, is also written through, handed on or exported here, and const does not freeze: what it holds at the call could not be listed. Use it only as the reference of $.state calls, as a source of the state library's functions imported from "claude-code", and in a spread into an object literal ({ ...+    3 , id }), or write the reference at the call   bH this module reads the engine's values, and this state.set matcher may name one the scan cannot list; write its plugin and key (a gate's id too) as literals, { plugin: "engine", key: "mode" }, there or in a const used for nothing else   O    a built-in draws Client from the table of $.ui.resolve, not as h("Client", ...)   U E $.wasm.compile takes a string literal naming a .wasm file of the plugin's own, so the files a module compiles can be listed, or bytes (got     rW isMadeAtRunTime C  aX Cannot destructure property 'spelling' from null or undefined value     U  http.      >F TemplateElement 	  ) isSpelled       ^!      same-thread 	  mB comesBack      R isKeptVerdict      'P  unloadCrashed   
  J isDeclared  	    opStreams      8 pendingBuilds        answeredCalls       v endedDispatches    _  pendingPresses     ס pendingResolves    z"  resolveCounter     }

// --- make (offset 7524233) ---
function make(v, depth) {
          if (depth >       	 ) {
            throw capErr('  8    ')
          }
          if (_isArray(v)) {
            6   d 
            const len = checkedLength(v)
                 Е 
                 I  
            childKeys = null; childLength = len
            return out
          }
          const out = {}; seen.set(v, out)
          childLength = 0
             R 
          let ks; try { ks = _keys(v) } catch (e) { lost(e); return out }
          childKeys = ks; childLength = ks.length
          return out
        }
        const root = make(rootVal, 1)
        let src = rootVal, out = root, keys = childKeys, len = childLength, i = 0, depth = 1
        let own = null, below = null
        for (;;) {
          if (i >= len) {
            if (below === null) return root
            own = below; below = own.below
            src = own.src; out = own.out; keys = own.keys; len = own.len; i = own.i; depth = own.depth
            continue
          }
          const at = i++
          let down = null, made
          if (keys === null) {
            try {
              const vi = src[at]
              if (vi === null || typeof vi !== 'object') { out[at] = typeof vi === 'function' ? undefined : vi; continue }
              const hit = seen.get(vi)
              if (hit !== undefined) { out[at] = hit; continue }
              made = out[at] = make(vi, depth + 1)
              down = vi
            } catch (e) { lost(e); out[at] = undefined; continue }
          } else {
            const k = keys[at]
                 ` if (k === '__proto__') continue >  Ǔ 
            try {
              const vk = src[k]
              if (typeof vk === 'function') continue
              made = vk
              if (vk !== null && typeof vk === 'object') {
                const hit = seen.get(vk)
                if (hit !== undefined) made = hit
                else { made = make(vk, depth + 1); down = vk }
              }
              _defineProperty(out, k, { value: made, writable: true, enumerable: true, configurable: true })
            } catch (e) { lost(e); continue }
          }
          if (down === null || childLength === 0) continue
          if (own === null) own = { src, out, keys, len, i, depth, below }
          else own.i = i
          below = own; own = null
          src = down; out = made; keys = childKeys; len = childLength; i = 0; depth = depth + 1
        }
      }

// --- run (offset 9211568) ---
function run(bundleIds) {
  var all = Number($.NSWorkspace.sharedWorkspace.runningApplications.count);
  var counts = bundleIds.map(function (bundleId) {
    return Number($.NSRunningApplication.runningApplicationsWithBundleIdentifier(bundleId).count);
  });
  if (!(all > 0) || counts.some(isNaN)) {
    return '';
  }
  return bundleIds.find(function (_bundleId, i) { return counts[i] > 0; }) || 'none';
}
   n com.apple.DwellControl  &  :
 com.apple.inputmethod.AssistiveControl     ޟ com.apple.AssistiveControl        page_up 	  < page_down   _  #& 
ObjC.import('Carbon');
ObjC.bindFunction('TISCopyCurrentKeyboardLayoutInputSource', ['void *', []]);
ObjC.bindFunction('TISGetInputSourceProperty', ['void *', ['void *', 'void *']]);
ObjC.bindFunction('CFDataGetBytePtr', ['void *', ['void *']]);
ObjC.bindFunction('LMGetKbdType', ['unsigned char', []]);
ObjC.bindFunction('UCKeyTranslate', ['int', ['void *', 'unsigned short', 'unsigned short', 'unsigned int', 'unsigned int', 'unsigned int', 'unsigned int *', 'unsigned long', 'unsigned long *', 'unsigned short *']]);
function run() {
  var source = $.TISCopyCurrentKeyboardLayoutInputSource();
  var layout = $.CFDataGetBytePtr($.TISGetInputSourceProperty(source, $.kTISPropertyUnicodeKeyLayoutData));
  var keyboard = $.LMGetKbdType();
  return [0, 2, 1].map(function (held) {
    var row = [];
    for (var key = 0; key < 128; key++) {
      var deadKeys = Ref('unsigned int'), length = Ref(), text = Ref();
      var failed = $.UCKeyTranslate(layout, key, 3, held, keyboard, 0, deadKeys, 1, length, text);
      row.push(failed || length[0] != 1 ? 0 : text[0]);
    }
    return row.join(' ');
  }).join(',');
}
      leftbracket     rightbracket	  KĐ backslash       ܄ backtick   Xi grave     SV 
ObjC.import('ApplicationServices');
ObjC.bindFunction('AXIsProcessTrusted', ['bool', []]);
ObjC.bindFunction('AXUIElementCreateSystemWide', ['id', []]);
ObjC.bindFunction('AXUIElementSetMessagingTimeout', ['int', ['id', 'float']]);
ObjC.bindFunction('AXUIElementCopyElementAtPosition', ['int', ['id', 'float', 'float', 'id*']]);
ObjC.bindFunction('AXUIElementCopyAttributeValue', ['int', ['id', 'id', 'id*']]);
ObjC.bindFunction('AXUIElementGetPid', ['int', ['id', 'int*']]);
function answerAt(screen, x, y) {
  var element = $(), role = $(), subrole = $(), pid = Ref();
  if ($.AXUIElementCopyElementAtPosition(screen, parseFloat(x), parseFloat(y), element) !== 0) {
    return '-';
  }
  $.AXUIElementCopyAttributeValue(element, $('AXRole'), role);
  $.AXUIElementCopyAttributeValue(element, $('AXSubrole'), subrole);
  if (role.js === 'AXMenuBarItem' && subrole.js === 'AXMenuExtra') {
    return 'icon';
  }
  var kind = role.js === 'AXMenuBarItem' ? 'title' : role.js === 'AXMenuBar' ? 'bar' : '';
  return kind && $.AXUIElementGetPid(element, pid) === 0 ? kind + ':' + pid[0] : '-';
}
function run(argv) {
  if (!$.AXIsProcessTrusted()) {
    return '';
  }
  var screen = $.AXUIElementCreateSystemWide();
  $.AXUIElementSetMessagingTimeout(screen, 1);
  var words = [];
  for (var i = 0; i + 2 < argv.length; i += 3) {
    words.push(answerAt(screen, argv[i], argv[i + 2]), answerAt(screen, argv[i + 1], argv[i + 2]));
  }
  return words.join(' ');
}
    Z% com.anthropic.cu.systemMenuBar  e  |"a 
ObjC.import('Cocoa');
ObjC.import('CoreGraphics');
ObjC.bindFunction('CGWindowListCopyWindowInfo', ['id', ['unsigned int', 'unsigned int']]);
var INCLUDING_WINDOW = 8;
function run(argv) {
  $.NSApplication.sharedApplication;
  var primaryHeight = $.NSScreen.screens.objectAtIndex(0).frame.size.height;
  var windowNumber = Number($.NSWindow.windowNumberAtPointBelowWindowWithWindowNumber(
    $.NSMakePoint(parseFloat(argv[0]), primaryHeight - parseFloat(argv[1])),
    0,
  ));
  if (windowNumber === 0) {
    return '';
  }
  var row = ObjC.deepUnwrap($.CGWindowListCopyWindowInfo(INCLUDING_WINDOW, windowNumber))[0];
  var app = $.NSRunningApplication.runningApplicationWithProcessIdentifier(row.kCGWindowOwnerPID);
  if (!app || app.isNil()) {
    return '';
  }
  var bundleId = app.bundleIdentifier;
  return !bundleId || bundleId.isNil() ? '' : bundleId.js;
}
      hS com.apple.dock     b; com.apple.Spotlight     com.apple.controlcenter    M com.apple.WindowManager     b com.apple.systemuiserver   [: unidentified window %  + a window that could not be identified   &  8 The app did not finish opening within     YN  seconds. It may still open, or macOS may be waiting for the user to confirm the launch, so take a screenshot before acting on the screen.  
  ىm pxPerToken     ɊQ maxTargetPx    U maxTargetTokens       wantsHideBeforeAction      T  explicitGrants      T policyDeniedBundleIds      V  grantByBundleId    lm isUserDenied%  2r file:///$bunfs/root/chunk-6j90tc3a.js      yo true or false      a a whole number     H3 a number%  [ file:///$bunfs/root/chunk-zkp3xsyp.js      w Cha     Rha %  +< file:///$bunfs/root/chunk-m4g2dcjt.js      }

// --- run (offset 9212657) ---
function run() {
  var source = $.TISCopyCurrentKeyboardLayoutInputSource();
  var layout = $.CFDataGetBytePtr($.TISGetInputSourceProperty(source, $.kTISPropertyUnicodeKeyLayoutData));
  var keyboard = $.LMGetKbdType();
  return [0, 2, 1].map(function (held) {
    var row = [];
    for (var key = 0; key < 128; key++) {
      var deadKeys = Ref('unsigned int'), length = Ref(), text = Ref();
      var failed = $.UCKeyTranslate(layout, key, 3, held, keyboard, 0, deadKeys, 1, length, text);
      row.push(failed || length[0] != 1 ? 0 : text[0]);
    }
    return row.join(' ');
  }).join(',');
}
      leftbracket     rightbracket	  KĐ backslash       ܄ backtick   Xi grave     SV 
ObjC.import('ApplicationServices');
ObjC.bindFunction('AXIsProcessTrusted', ['bool', []]);
ObjC.bindFunction('AXUIElementCreateSystemWide', ['id', []]);
ObjC.bindFunction('AXUIElementSetMessagingTimeout', ['int', ['id', 'float']]);
ObjC.bindFunction('AXUIElementCopyElementAtPosition', ['int', ['id', 'float', 'float', 'id*']]);
ObjC.bindFunction('AXUIElementCopyAttributeValue', ['int', ['id', 'id', 'id*']]);
ObjC.bindFunction('AXUIElementGetPid', ['int', ['id', 'int*']]);
function answerAt(screen, x, y) {
  var element = $(), role = $(), subrole = $(), pid = Ref();
  if ($.AXUIElementCopyElementAtPosition(screen, parseFloat(x), parseFloat(y), element) !== 0) {
    return '-';
  }
  $.AXUIElementCopyAttributeValue(element, $('AXRole'), role);
  $.AXUIElementCopyAttributeValue(element, $('AXSubrole'), subrole);
  if (role.js === 'AXMenuBarItem' && subrole.js === 'AXMenuExtra') {
    return 'icon';
  }
  var kind = role.js === 'AXMenuBarItem' ? 'title' : role.js === 'AXMenuBar' ? 'bar' : '';
  return kind && $.AXUIElementGetPid(element, pid) === 0 ? kind + ':' + pid[0] : '-';
}
function run(argv) {
  if (!$.AXIsProcessTrusted()) {
    return '';
  }
  var screen = $.AXUIElementCreateSystemWide();
  $.AXUIElementSetMessagingTimeout(screen, 1);
  var words = [];
  for (var i = 0; i + 2 < argv.length; i += 3) {
    words.push(answerAt(screen, argv[i], argv[i + 2]), answerAt(screen, argv[i + 1], argv[i + 2]));
  }
  return words.join(' ');
}
    Z% com.anthropic.cu.systemMenuBar  e  |"a 
ObjC.import('Cocoa');
ObjC.import('CoreGraphics');
ObjC.bindFunction('CGWindowListCopyWindowInfo', ['id', ['unsigned int', 'unsigned int']]);
var INCLUDING_WINDOW = 8;
function run(argv) {
  $.NSApplication.sharedApplication;
  var primaryHeight = $.NSScreen.screens.objectAtIndex(0).frame.size.height;
  var windowNumber = Number($.NSWindow.windowNumberAtPointBelowWindowWithWindowNumber(
    $.NSMakePoint(parseFloat(argv[0]), primaryHeight - parseFloat(argv[1])),
    0,
  ));
  if (windowNumber === 0) {
    return '';
  }
  var row = ObjC.deepUnwrap($.CGWindowListCopyWindowInfo(INCLUDING_WINDOW, windowNumber))[0];
  var app = $.NSRunningApplication.runningApplicationWithProcessIdentifier(row.kCGWindowOwnerPID);
  if (!app || app.isNil()) {
    return '';
  }
  var bundleId = app.bundleIdentifier;
  return !bundleId || bundleId.isNil() ? '' : bundleId.js;
}
      hS com.apple.dock     b; com.apple.Spotlight     com.apple.controlcenter    M com.apple.WindowManager     b com.apple.systemuiserver   [: unidentified window %  + a window that could not be identified   &  8 The app did not finish opening within     YN  seconds. It may still open, or macOS may be waiting for the user to confirm the launch, so take a screenshot before acting on the screen.  
  ىm pxPerToken     ɊQ maxTargetPx    U maxTargetTokens       wantsHideBeforeAction      T  explicitGrants      T policyDeniedBundleIds      V  grantByBundleId    lm isUserDenied%  2r file:///$bunfs/root/chunk-6j90tc3a.js      yo true or false      a a whole number     H3 a number%  [ file:///$bunfs/root/chunk-zkp3xsyp.js      w Cha     Rha %  +< file:///$bunfs/root/chunk-m4g2dcjt.js      }

// --- answerAt (offset 9213833) ---
function answerAt(screen, x, y) {
  var element = $(), role = $(), subrole = $(), pid = Ref();
  if ($.AXUIElementCopyElementAtPosition(screen, parseFloat(x), parseFloat(y), element) !== 0) {
    return '-';
  }
  $.AXUIElementCopyAttributeValue(element, $('AXRole'), role);
  $.AXUIElementCopyAttributeValue(element, $('AXSubrole'), subrole);
  if (role.js === 'AXMenuBarItem' && subrole.js === 'AXMenuExtra') {
    return 'icon';
  }
  var kind = role.js === 'AXMenuBarItem' ? 'title' : role.js === 'AXMenuBar' ? 'bar' : '';
  return kind && $.AXUIElementGetPid(element, pid) === 0 ? kind + ':' + pid[0] : '-';
}
function run(argv) {
  if (!$.AXIsProcessTrusted()) {
    return '';
  }
  var screen = $.AXUIElementCreateSystemWide();
  $.AXUIElementSetMessagingTimeout(screen, 1);
  var words = [];
  for (var i = 0; i + 2 < argv.length; i += 3) {
    words.push(answerAt(screen, argv[i], argv[i + 2]), answerAt(screen, argv[i + 1], argv[i + 2]));
  }
  return words.join(' ');
}
    Z% com.anthropic.cu.systemMenuBar  e  |"a 
ObjC.import('Cocoa');
ObjC.import('CoreGraphics');
ObjC.bindFunction('CGWindowListCopyWindowInfo', ['id', ['unsigned int', 'unsigned int']]);
var INCLUDING_WINDOW = 8;
function run(argv) {
  $.NSApplication.sharedApplication;
  var primaryHeight = $.NSScreen.screens.objectAtIndex(0).frame.size.height;
  var windowNumber = Number($.NSWindow.windowNumberAtPointBelowWindowWithWindowNumber(
    $.NSMakePoint(parseFloat(argv[0]), primaryHeight - parseFloat(argv[1])),
    0,
  ));
  if (windowNumber === 0) {
    return '';
  }
  var row = ObjC.deepUnwrap($.CGWindowListCopyWindowInfo(INCLUDING_WINDOW, windowNumber))[0];
  var app = $.NSRunningApplication.runningApplicationWithProcessIdentifier(row.kCGWindowOwnerPID);
  if (!app || app.isNil()) {
    return '';
  }
  var bundleId = app.bundleIdentifier;
  return !bundleId || bundleId.isNil() ? '' : bundleId.js;
}
      hS com.apple.dock     b; com.apple.Spotlight     com.apple.controlcenter    M com.apple.WindowManager     b com.apple.systemuiserver   [: unidentified window %  + a window that could not be identified   &  8 The app did not finish opening within     YN  seconds. It may still open, or macOS may be waiting for the user to confirm the launch, so take a screenshot before acting on the screen.  
  ىm pxPerToken     ɊQ maxTargetPx    U maxTargetTokens       wantsHideBeforeAction      T  explicitGrants      T policyDeniedBundleIds      V  grantByBundleId    lm isUserDenied%  2r file:///$bunfs/root/chunk-6j90tc3a.js      yo true or false      a a whole number     H3 a number%  [ file:///$bunfs/root/chunk-zkp3xsyp.js      w Cha     Rha %  +< file:///$bunfs/root/chunk-m4g2dcjt.js      }

// --- run (offset 9214448) ---
function run(argv) {
  if (!$.AXIsProcessTrusted()) {
    return '';
  }
  var screen = $.AXUIElementCreateSystemWide();
  $.AXUIElementSetMessagingTimeout(screen, 1);
  var words = [];
  for (var i = 0; i + 2 < argv.length; i += 3) {
    words.push(answerAt(screen, argv[i], argv[i + 2]), answerAt(screen, argv[i + 1], argv[i + 2]));
  }
  return words.join(' ');
}
    Z% com.anthropic.cu.systemMenuBar  e  |"a 
ObjC.import('Cocoa');
ObjC.import('CoreGraphics');
ObjC.bindFunction('CGWindowListCopyWindowInfo', ['id', ['unsigned int', 'unsigned int']]);
var INCLUDING_WINDOW = 8;
function run(argv) {
  $.NSApplication.sharedApplication;
  var primaryHeight = $.NSScreen.screens.objectAtIndex(0).frame.size.height;
  var windowNumber = Number($.NSWindow.windowNumberAtPointBelowWindowWithWindowNumber(
    $.NSMakePoint(parseFloat(argv[0]), primaryHeight - parseFloat(argv[1])),
    0,
  ));
  if (windowNumber === 0) {
    return '';
  }
  var row = ObjC.deepUnwrap($.CGWindowListCopyWindowInfo(INCLUDING_WINDOW, windowNumber))[0];
  var app = $.NSRunningApplication.runningApplicationWithProcessIdentifier(row.kCGWindowOwnerPID);
  if (!app || app.isNil()) {
    return '';
  }
  var bundleId = app.bundleIdentifier;
  return !bundleId || bundleId.isNil() ? '' : bundleId.js;
}
      hS com.apple.dock     b; com.apple.Spotlight     com.apple.controlcenter    M com.apple.WindowManager     b com.apple.systemuiserver   [: unidentified window %  + a window that could not be identified   &  8 The app did not finish opening within     YN  seconds. It may still open, or macOS may be waiting for the user to confirm the launch, so take a screenshot before acting on the screen.  
  ىm pxPerToken     ɊQ maxTargetPx    U maxTargetTokens       wantsHideBeforeAction      T  explicitGrants      T policyDeniedBundleIds      V  grantByBundleId    lm isUserDenied%  2r file:///$bunfs/root/chunk-6j90tc3a.js      yo true or false      a a whole number     H3 a number%  [ file:///$bunfs/root/chunk-zkp3xsyp.js      w Cha     Rha %  +< file:///$bunfs/root/chunk-m4g2dcjt.js      }

// --- run (offset 9215033) ---
function run(argv) {
  $.NSApplication.sharedApplication;
  var primaryHeight = $.NSScreen.screens.objectAtIndex(0).frame.size.height;
  var windowNumber = Number($.NSWindow.windowNumberAtPointBelowWindowWithWindowNumber(
    $.NSMakePoint(parseFloat(argv[0]), primaryHeight - parseFloat(argv[1])),
    0,
  ));
  if (windowNumber === 0) {
    return '';
  }
  var row = ObjC.deepUnwrap($.CGWindowListCopyWindowInfo(INCLUDING_WINDOW, windowNumber))[0];
  var app = $.NSRunningApplication.runningApplicationWithProcessIdentifier(row.kCGWindowOwnerPID);
  if (!app || app.isNil()) {
    return '';
  }
  var bundleId = app.bundleIdentifier;
  return !bundleId || bundleId.isNil() ? '' : bundleId.js;
}
      hS com.apple.dock     b; com.apple.Spotlight     com.apple.controlcenter    M com.apple.WindowManager     b com.apple.systemuiserver   [: unidentified window %  + a window that could not be identified   &  8 The app did not finish opening within     YN  seconds. It may still open, or macOS may be waiting for the user to confirm the launch, so take a screenshot before acting on the screen.  
  ىm pxPerToken     ɊQ maxTargetPx    U maxTargetTokens       wantsHideBeforeAction      T  explicitGrants      T policyDeniedBundleIds      V  grantByBundleId    lm isUserDenied%  2r file:///$bunfs/root/chunk-6j90tc3a.js      yo true or false      a a whole number     H3 a number%  [ file:///$bunfs/root/chunk-zkp3xsyp.js      w Cha     Rha %  +< file:///$bunfs/root/chunk-m4g2dcjt.js      }

// --- textOf (offset 9545968) ---
function textOf(made) {
        const levels = new _WeakMap()
        let left =       W , objectsLeft =    q , itemsLeft =     Գ  
        const text = _stringify(made, function (key, value) {
          left -= 1 + (_isArray(this) ? 0 : key.length) + (typeof value === 'string' ? value.length : 1)
          if (left < 0) throw capErr('  q  ~ / ')
          if (value !== null && typeof value === 'object') {
            if (--objectsLeft < 0) throw capErr('   5   
 ')
            if (_isArray(value) && value.length >    3  E^  && (itemsLeft -= value.length) < 0) throw capErr(' Q   q< ')
            const level = (levels.get(this) ?? 0) + 1
            if (level >        Z ) throw capErr('p  A ')
            levels.set(value, level)
          }
          return value
        })
        if (text.length > i  Y ')
        return text
      }
      return (v) => {
        try {
          const found = { __proto__: null, hasLongList: false }
          const made = copy(v, found)
          return typeof made === 'string' || found.hasLongList ? textOf(made) : made
        } catch (e) {
          // Only the walk's and the engine's own errors get here.
          return '   A  m ' + _ownDescriptor(e, 'message').value
        }
      }
    }

// --- Board (offset 9717063) ---
function Board(props, surface) { ... })       does not parse:       ҂ , compiled line    9 ; $ is always spelled $.noun.event(...) at the call site, on is always on("<event>", hook), and next.to always next.to(e, "<tier>")     6z isStart G   S  Cannot destructure property 'discriminant' from null or undefined value    q+_ discriminant
    /a/.source  (   code nested too deep to scan: more than :     scopes (functions, blocks, loops) open inside one another     }

// --- declaration (offset 10831828) ---
function declaration (function  ;   ($) { ... }), which a bundle of the module keeps as written D  ]j next is destructured other than into an object pattern of plain keys!  ^ a rest of next (it holds next.to)   /  p a computed or quoted key destructured from next d  @ next.to is destructured from next; it is reached only as next.to(e, "<tier>") on the hook's own next,     next.to is reached through optional chaining\  - next.to is used as a value (bound, passed or read) instead of called as next.to(e, "<tier>")8  b  next.to is called without (e, "<tier>") or with a spread.  m next.to is called with more than (e, "<tier>")  _    next.to names its tier other than as a string literal (a variable, a template or an expression)    D? next.to names " z  Y ", destructured from $ at engine.create, is read (a noun bound to a name); leave it unread or call it as $.noun.event(...)     R a template string      ~  a conditional   A    Cannot destructure property 'onName' from null or undefined value   2  mq "to" is a string literal, or a list of them, from   O  > , written in the call, so the streams a module's hooks stand on can be listed:     }

// --- source (offset 13011091) ---
function source(el){
var out='';
for(var n=el.firstChild;n;n=n.nextSibling){
if(n.nodeType===3)out+=n.data;
else if(n.nodeName==='BR')out+='<br>';
else if(n.nodeType===1)out+=(out.slice(-1)==='<'&&n.textContent[0]==='>'?'<'+n.localName+'>':'')+source(n);
}
return out;
}
var items=pres.map(function(pre){
var mount=document.createElement('div');mount.className='mermaid-diagram';
return {pre:pre,mount:mount,src:source(pre),text:pre.textContent};
});
var seq=0;
var renderGen=0;
var lastKey='';
function token(){
try{return window.crypto.getRandomValues(new Uint32Array(4)).join('-');}
catch(e){return Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);}
}
function pageBg(fallback){
var els=[document.body,document.documentElement];
for(var i=0;i<els.length;i++){
var c=els[i]&&getComputedStyle(els[i]).backgroundColor;
if(c&&c!=='transparent'&&c!=='rgba(0, 0, 0, 0)')return c;
}
return fallback;
}
function render(){
var theme=root.getAttribute('data-theme');
var dark=theme==='dark'||(!!(mq&&mq.matches)&&theme!=='light');
var pal=dark?CFG.palettes.dark:CFG.palettes.light;
var bg=pageBg(pal.bg);
var key=(dark?'d':'l')+'|'+bg;
if(key===lastKey)return;
lastKey=key;
var gen=++renderGen;
var font=getComputedStyle(document.body).fontFamily||'sans-serif';
var nat={useMaxWidth:false};
mermaid.initialize({
startOnLoad:false,securityLevel:'strict',theme:'base',
flowchart:nat,sequence:nat,er:nat,state:nat,class:nat,pie:nat,
gantt:nat,journey:nat,timeline:nat,gitGraph:nat,mindmap:nat,xyChart:nat,
quadrantChart:nat,sankey:nat,c4:nat,requirement:nat,block:nat,
packet:nat,kanban:nat,architecture:nat,radar:nat,
themeVariables:{background:bg,mainBkg:pal.surface,primaryColor:pal.surface,
primaryTextColor:pal.text,lineColor:pal.line,primaryBorderColor:pal.border,
nodeBorder:pal.border,clusterBorder:pal.border,edgeLabelBackground:bg,
clusterBkg:'rgba(127,127,127,0.07)',titleColor:pal.text,
darkMode:dark,rowOdd:bg,rowEven:'rgba(127,127,127,0.07)',
attributeBackgroundColorOdd:bg,attributeBackgroundColorEven:'rgba(127,127,127,0.07)',
fontSize:'16px',fontFamily:font},
themeCSS:'.node rect, .node circle, .node polygon, .node path, .cluster rect { stroke-width: 2px; }'
});
items.forEach(function(it){
var name='claude-mermaid-'+seq++;
var id='claude-mermaid-'+token();
mermaid.render(id,it.src).catch(function(e){
if(it.src===it.text)throw e;
return mermaid.render(id,it.text);
}).then(function(r){
if(gen!==renderGen)return;
var prev=it.pre.previousElementSibling;
if(prev&&prev.className==='mermaid-diagram'&&prev!==it.mount)return;
it.mount.innerHTML=r.svg.split(id).join(name);
if(!it.mount.parentNode)it.pre.parentNode.insertBefore(it.mount,it.pre);
it.pre.style.display='none';
},function(){
var scratch=document.getElementById(id);
if(scratch)scratch.parentNode.removeChild(scratch);
scratch=document.getElementById('d'+id);
if(scratch)scratch.parentNode.removeChild(scratch);
if(gen!==renderGen)return;
if(it.mount.parentNode)it.mount.parentNode.removeChild(it.mount);
it.pre.style.display='';
});
});
}
render();
if(mq&&mq.addEventListener)mq.addEventListener('change',render);
if(typeof MutationObserver!=='undefined')new MutationObserver(render).observe(root,{attributes:true,attributeFilter:['data-theme']});
}

// --- token (offset 13011586) ---
function token(){
try{return window.crypto.getRandomValues(new Uint32Array(4)).join('-');}
catch(e){return Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2);}
}
function pageBg(fallback){
var els=[document.body,document.documentElement];
for(var i=0;i<els.length;i++){
var c=els[i]&&getComputedStyle(els[i]).backgroundColor;
if(c&&c!=='transparent'&&c!=='rgba(0, 0, 0, 0)')return c;
}
return fallback;
}
function render(){
var theme=root.getAttribute('data-theme');
var dark=theme==='dark'||(!!(mq&&mq.matches)&&theme!=='light');
var pal=dark?CFG.palettes.dark:CFG.palettes.light;
var bg=pageBg(pal.bg);
var key=(dark?'d':'l')+'|'+bg;
if(key===lastKey)return;
lastKey=key;
var gen=++renderGen;
var font=getComputedStyle(document.body).fontFamily||'sans-serif';
var nat={useMaxWidth:false};
mermaid.initialize({
startOnLoad:false,securityLevel:'strict',theme:'base',
flowchart:nat,sequence:nat,er:nat,state:nat,class:nat,pie:nat,
gantt:nat,journey:nat,timeline:nat,gitGraph:nat,mindmap:nat,xyChart:nat,
quadrantChart:nat,sankey:nat,c4:nat,requirement:nat,block:nat,
packet:nat,kanban:nat,architecture:nat,radar:nat,
themeVariables:{background:bg,mainBkg:pal.surface,primaryColor:pal.surface,
primaryTextColor:pal.text,lineColor:pal.line,primaryBorderColor:pal.border,
nodeBorder:pal.border,clusterBorder:pal.border,edgeLabelBackground:bg,
clusterBkg:'rgba(127,127,127,0.07)',titleColor:pal.text,
darkMode:dark,rowOdd:bg,rowEven:'rgba(127,127,127,0.07)',
attributeBackgroundColorOdd:bg,attributeBackgroundColorEven:'rgba(127,127,127,0.07)',
fontSize:'16px',fontFamily:font},
themeCSS:'.node rect, .node circle, .node polygon, .node path, .cluster rect { stroke-width: 2px; }'
});
items.forEach(function(it){
var name='claude-mermaid-'+seq++;
var id='claude-mermaid-'+token();
mermaid.render(id,it.src).catch(function(e){
if(it.src===it.text)throw e;
return mermaid.render(id,it.text);
}).then(function(r){
if(gen!==renderGen)return;
var prev=it.pre.previousElementSibling;
if(prev&&prev.className==='mermaid-diagram'&&prev!==it.mount)return;
it.mount.innerHTML=r.svg.split(id).join(name);
if(!it.mount.parentNode)it.pre.parentNode.insertBefore(it.mount,it.pre);
it.pre.style.display='none';
},function(){
var scratch=document.getElementById(id);
if(scratch)scratch.parentNode.removeChild(scratch);
scratch=document.getElementById('d'+id);
if(scratch)scratch.parentNode.removeChild(scratch);
if(gen!==renderGen)return;
if(it.mount.parentNode)it.mount.parentNode.removeChild(it.mount);
it.pre.style.display='';
});
});
}
render();
if(mq&&mq.addEventListener)mq.addEventListener('change',render);
if(typeof MutationObserver!=='undefined')new MutationObserver(render).observe(root,{attributes:true,attributeFilter:['data-theme']});
}

// --- pageBg (offset 13011769) ---
function pageBg(fallback){
var els=[document.body,document.documentElement];
for(var i=0;i<els.length;i++){
var c=els[i]&&getComputedStyle(els[i]).backgroundColor;
if(c&&c!=='transparent'&&c!=='rgba(0, 0, 0, 0)')return c;
}
return fallback;
}
function render(){
var theme=root.getAttribute('data-theme');
var dark=theme==='dark'||(!!(mq&&mq.matches)&&theme!=='light');
var pal=dark?CFG.palettes.dark:CFG.palettes.light;
var bg=pageBg(pal.bg);
var key=(dark?'d':'l')+'|'+bg;
if(key===lastKey)return;
lastKey=key;
var gen=++renderGen;
var font=getComputedStyle(document.body).fontFamily||'sans-serif';
var nat={useMaxWidth:false};
mermaid.initialize({
startOnLoad:false,securityLevel:'strict',theme:'base',
flowchart:nat,sequence:nat,er:nat,state:nat,class:nat,pie:nat,
gantt:nat,journey:nat,timeline:nat,gitGraph:nat,mindmap:nat,xyChart:nat,
quadrantChart:nat,sankey:nat,c4:nat,requirement:nat,block:nat,
packet:nat,kanban:nat,architecture:nat,radar:nat,
themeVariables:{background:bg,mainBkg:pal.surface,primaryColor:pal.surface,
primaryTextColor:pal.text,lineColor:pal.line,primaryBorderColor:pal.border,
nodeBorder:pal.border,clusterBorder:pal.border,edgeLabelBackground:bg,
clusterBkg:'rgba(127,127,127,0.07)',titleColor:pal.text,
darkMode:dark,rowOdd:bg,rowEven:'rgba(127,127,127,0.07)',
attributeBackgroundColorOdd:bg,attributeBackgroundColorEven:'rgba(127,127,127,0.07)',
fontSize:'16px',fontFamily:font},
themeCSS:'.node rect, .node circle, .node polygon, .node path, .cluster rect { stroke-width: 2px; }'
});
items.forEach(function(it){
var name='claude-mermaid-'+seq++;
var id='claude-mermaid-'+token();
mermaid.render(id,it.src).catch(function(e){
if(it.src===it.text)throw e;
return mermaid.render(id,it.text);
}).then(function(r){
if(gen!==renderGen)return;
var prev=it.pre.previousElementSibling;
if(prev&&prev.className==='mermaid-diagram'&&prev!==it.mount)return;
it.mount.innerHTML=r.svg.split(id).join(name);
if(!it.mount.parentNode)it.pre.parentNode.insertBefore(it.mount,it.pre);
it.pre.style.display='none';
},function(){
var scratch=document.getElementById(id);
if(scratch)scratch.parentNode.removeChild(scratch);
scratch=document.getElementById('d'+id);
if(scratch)scratch.parentNode.removeChild(scratch);
if(gen!==renderGen)return;
if(it.mount.parentNode)it.mount.parentNode.removeChild(it.mount);
it.pre.style.display='';
});
});
}
render();
if(mq&&mq.addEventListener)mq.addEventListener('change',render);
if(typeof MutationObserver!=='undefined')new MutationObserver(render).observe(root,{attributes:true,attributeFilter:['data-theme']});
}

// --- render (offset 13012012) ---
function render(){
var theme=root.getAttribute('data-theme');
var dark=theme==='dark'||(!!(mq&&mq.matches)&&theme!=='light');
var pal=dark?CFG.palettes.dark:CFG.palettes.light;
var bg=pageBg(pal.bg);
var key=(dark?'d':'l')+'|'+bg;
if(key===lastKey)return;
lastKey=key;
var gen=++renderGen;
var font=getComputedStyle(document.body).fontFamily||'sans-serif';
var nat={useMaxWidth:false};
mermaid.initialize({
startOnLoad:false,securityLevel:'strict',theme:'base',
flowchart:nat,sequence:nat,er:nat,state:nat,class:nat,pie:nat,
gantt:nat,journey:nat,timeline:nat,gitGraph:nat,mindmap:nat,xyChart:nat,
quadrantChart:nat,sankey:nat,c4:nat,requirement:nat,block:nat,
packet:nat,kanban:nat,architecture:nat,radar:nat,
themeVariables:{background:bg,mainBkg:pal.surface,primaryColor:pal.surface,
primaryTextColor:pal.text,lineColor:pal.line,primaryBorderColor:pal.border,
nodeBorder:pal.border,clusterBorder:pal.border,edgeLabelBackground:bg,
clusterBkg:'rgba(127,127,127,0.07)',titleColor:pal.text,
darkMode:dark,rowOdd:bg,rowEven:'rgba(127,127,127,0.07)',
attributeBackgroundColorOdd:bg,attributeBackgroundColorEven:'rgba(127,127,127,0.07)',
fontSize:'16px',fontFamily:font},
themeCSS:'.node rect, .node circle, .node polygon, .node path, .cluster rect { stroke-width: 2px; }'
});
items.forEach(function(it){
var name='claude-mermaid-'+seq++;
var id='claude-mermaid-'+token();
mermaid.render(id,it.src).catch(function(e){
if(it.src===it.text)throw e;
return mermaid.render(id,it.text);
}).then(function(r){
if(gen!==renderGen)return;
var prev=it.pre.previousElementSibling;
if(prev&&prev.className==='mermaid-diagram'&&prev!==it.mount)return;
it.mount.innerHTML=r.svg.split(id).join(name);
if(!it.mount.parentNode)it.pre.parentNode.insertBefore(it.mount,it.pre);
it.pre.style.display='none';
},function(){
var scratch=document.getElementById(id);
if(scratch)scratch.parentNode.removeChild(scratch);
scratch=document.getElementById('d'+id);
if(scratch)scratch.parentNode.removeChild(scratch);
if(gen!==renderGen)return;
if(it.mount.parentNode)it.mount.parentNode.removeChild(it.mount);
it.pre.style.display='';
});
});
}
render();
if(mq&&mq.addEventListener)mq.addEventListener('change',render);
if(typeof MutationObserver!=='undefined')new MutationObserver(render).observe(root,{attributes:true,attributeFilter:['data-theme']});
}

// --- _check (offset 15450958) ---
function _check() {'use strict';
     
}      g WorkflowAgentCapError      PS Workflow token budget exceeded (m   ߴ  output tokens). Stopping further agent() calls. In-flight agents will complete; their results are preserved.      C WorkflowBudgetExceededError 	  Y D Workflow        ) would override    "   ;    b u t   d o e s   n o t   p a r s e       k e e p i n g   t h e   
  U_ bodyParses     B  \.(mjs|cjs|ts)$ K    \    i s   a   l i n k   t o   n o   r e g u l a r   f i l e ,   o r   o n e   r e f u s e d   f o r   w h e r e   i t   l e a d s       s k i p p i n g   	   r  exceeds        pK4   b y t e s       s k i p p i n g         has invalid meta:      V*       s k i p p i n g      	 User workflows listing of       E   p a g e s       l o a d i n g   t h e        _  workflow files seen0  e  could not be read through the storage backend (    e )       s k i p p i n g     agentsAtOnce  2S scriptPath must be a script path this tool returned, or a file you can already read (the working directory or a directory you have added):     : 
A session that cannot call B     cannot load any scriptPath. Pass the whole script inline through      Q2 's `script` input instead.     g Workflow script file not found: $   4+ Failed to read workflow script file    > Workflow script file    
  ӌ readScript      v tengu_bubbly_harbor &  ø CLAUDE_CODE_WORKFLOW_PROMPT_PROVENANCE  7  M the agent's task, under the frame unless framing is off 	  @ withCalls   4  1˲ Failed to provide surviving structured output after    R  attempts (    1/  retracted by a model fallback) 0   Failed to provide valid structured output after     Ux       l a s t   S t r u c t u r e d O u t p u t   e r r o r :       f ^<tool_use_error>      \y <\/tool_use_error>$    D  tengu_harmonic_bumblebee   }

// --- accept (offset 17957071) ---
function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
            var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
            var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
            var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
            var _, done = false;
            for (var i = decorators.length - 1; i >= 0; i--) {
                var context = {};
                for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
                for (var p in contextIn.access) context.access[p] = contextIn.access[p];
                context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
                var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
                if (kind === "accessor") {
                    if (result === void 0) continue;
                    if (result === null || typeof result !== "object") throw new TypeError("Object expected");
                    if (_ = accept(result.get)) descriptor.get = _;
                    if (_ = accept(result.set)) descriptor.set = _;
                    if (_ = accept(result.init)) initializers.unshift(_);
                }
                else if (_ = accept(result)) {
                    if (kind === "field") initializers.unshift(_);
                    else descriptor[key] = _;
                }
            }
            if (target) Object.defineProperty(target, contextIn.name, descriptor);
            done = true;
        }

// --- awaitReturn (offset 17960647) ---
function awaitReturn(f) { return function (v) { return Promise.resolve(v).then(f, reject); }; }
            function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
            function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
            function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
            function fulfill(value) { resume("next", value); }
            function reject(value) { resume("throw", value); }
            function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
        }

// --- verb (offset 17960755) ---
function verb(n, f) { if (g[n]) { i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; if (f) i[n] = f(i[n]); } }
            function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
            function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
            function fulfill(value) { resume("next", value); }
            function reject(value) { resume("throw", value); }
            function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
        }

// --- resume (offset 17960936) ---
function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
            function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
            function fulfill(value) { resume("next", value); }
            function reject(value) { resume("throw", value); }
            function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
        }

// --- step (offset 17961031) ---
function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
            function fulfill(value) { resume("next", value); }
            function reject(value) { resume("throw", value); }
            function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
        }

// --- fulfill (offset 17961164) ---
function fulfill(value) { resume("next", value); }
            function reject(value) { resume("throw", value); }
            function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
        }

// --- reject (offset 17961227) ---
function reject(value) { resume("throw", value); }
            function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
        }

// --- settle (offset 17961290) ---
function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
        }

// --- verb (offset 17961713) ---
function verb(n, f) { i[n] = o[n] ? function (v) { return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v; } : f; }
            }

// --- verb (offset 17962382) ---
function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
                function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
            }

// --- settle (offset 17962559) ---
function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
            }

// --- adopt (offset 17963512) ---
function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
                return new (P || (P = Promise))(function (resolve, reject) {
                    function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
                    function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
                    function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
                    step((generator = generator.apply(thisArg, _arguments || [])).next());
                });
            }

// --- fulfilled (offset 17963718) ---
function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
                    function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
                    function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
                    step((generator = generator.apply(thisArg, _arguments || [])).next());
                }

// --- rejected (offset 17963830) ---
function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
                    function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
                    step((generator = generator.apply(thisArg, _arguments || [])).next());
                }

// --- step (offset 17963945) ---
function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
                    step((generator = generator.apply(thisArg, _arguments || [])).next());
                }

// --- __ (offset 17964982) ---
function __() { this.constructor = d; }
                    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
                }

// --- verb (offset 17968463) ---
function verb(n) { return function (v) { return step([n, v]); }; }
                function step(op) {
                    if (f) throw new TypeError("Generator is already executing.");
                    while (g && (g = 0, op[0] && (_ = 0)), _) try {
                        if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
                        if (y = 0, t) op = [op[0] & 2, t.value];
                        switch (op[0]) {
                            case 0: case 1: t = op; break;
                            case 4: _.label++; return { value: op[1], done: false };
                            case 5: _.label++; y = op[1]; op = [0]; continue;
                            case 7: op = _.ops.pop(); _.trys.pop(); continue;
                            default:
                                if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                                if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                                if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                                if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                                if (t[2]) _.ops.pop();
                                _.trys.pop(); continue;
                        }
                        op = body.call(thisArg, _);
                    } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
                    if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
                }
            }

// --- step (offset 17968546) ---
function step(op) {
                    if (f) throw new TypeError("Generator is already executing.");
                    while (g && (g = 0, op[0] && (_ = 0)), _) try {
                        if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
                        if (y = 0, t) op = [op[0] & 2, t.value];
                        switch (op[0]) {
                            case 0: case 1: t = op; break;
                            case 4: _.label++; return { value: op[1], done: false };
                            case 5: _.label++; y = op[1]; op = [0]; continue;
                            case 7: op = _.ops.pop(); _.trys.pop(); continue;
                            default:
                                if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                                if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                                if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                                if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                                if (t[2]) _.ops.pop();
                                _.trys.pop(); continue;
                        }
                        op = body.call(thisArg, _);
                    } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
                    if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
                }
            }

// --- fail (offset 17975837) ---
function fail(e) {
                    env.error = env.hasError ? new SuppressedError(e, env.error, "An error was suppressed during disposal.") : e;
                    env.hasError = true;
                }
                var r, s = 0;
                function next() {
                    while (r = env.stack.pop()) {
                        try {
                            if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
                            if (r.dispose) {
                                var result = r.dispose.call(r.value);
                                if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e) { fail(e); return next(); });
                            }
                            else s |= 1;
                        }
                        catch (e) {
                            fail(e);
                        }
                    }
                    if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
                    if (env.hasError) throw env.error;
                }
                return next();
            }

// --- next (offset 17976091) ---
function next() {
                    while (r = env.stack.pop()) {
                        try {
                            if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
                            if (r.dispose) {
                                var result = r.dispose.call(r.value);
                                if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e) { fail(e); return next(); });
                            }
                            else s |= 1;
                        }
                        catch (e) {
                            fail(e);
                        }
                    }
                    if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
                    if (env.hasError) throw env.error;
                }
                return next();
            }

// --- e (offset 174618296) ---
function e(...o){let i=t?t.apply(this,o):o[0],{cache:u}=e,c=u.has(i),k=c?u.get(i):n.apply(this,o);if(!c)e.cache=u.set(s(i),k)??u;return k}return e.cache=new w.Cache,e}

// --- enableOverride (offset 174620219) ---
function enableOverride(proto, key) {
      const d = Object.getOwnPropertyDescriptor(proto, key);
      if (!d || 'get' in d) return;
      const v = d.value;
      Object.defineProperty(proto, key, {
        get() { return v },
        set(nv) {
          'use strict';
          if (this === proto || (typeof this !== 'object' && typeof this !== 'function')) return;
          Object.defineProperty(this, key, { value: nv, writable: true, enumerable: true, configurable: true });
        },
        enumerable: d.enumerable, configurable: true,
      });
    }
    {
      const { apply, defineProperty, getOwnPropertyDescriptor } = Reflect;
      const standInFor = builtin => {
        const { standIn } = {
          standIn() { 'use strict'; const result = apply(builtin, this, arguments); return result },
        };
        for (const k of ['length', 'name']) defineProperty(standIn, k, getOwnPropertyDescriptor(builtin, k));
        return standIn;
      };
      for (const [proto, keys] of [
        [RegExp.prototype, ['test', Symbol.match, Symbol.matchAll, Symbol.replace, Symbol.search, Symbol.split]],
        [globalThis.Iterator?.prototype ?? {}, ['forEach', 'toArray', 'constructor', Symbol.toStringTag]],
      ]) for (const k of keys) {
        const d = Object.getOwnPropertyDescriptor(proto, k);
        const part = d?.set ? 'set' : 'value';
        if (typeof d?.[part] !== 'function') continue;
        Object.defineProperty(proto, k, { [part]: standInFor(d[part]) });
      }
    }
    const errorCtors = [Error, EvalError, RangeError, ReferenceError, SyntaxError, TypeError, URIError, AggregateError, globalThis.SuppressedError].filter(Boolean);
    const errorProtos = errorCtors.map(C => C.prototype);
    for (const [proto, keys] of [
      // All Object.prototype data props \u2014 Object.assign({}, {propertyIsEnumerable:x})
      // and friends would otherwise throw post-freeze. Accessor props (__proto__,
      // __define/lookupGetter__) are skipped by the 'get' in d guard above.
      [Object.prototype, Object.getOwnPropertyNames(Object.prototype)],
      [Function.prototype, ['toString', 'constructor', 'name', 'length']],
      [Array.prototype, ['toString', 'constructor']],
      [Date.prototype, ['toString', 'toLocaleString', 'valueOf', 'constructor']],
      ...errorProtos.map(p => [p, ['name', 'message', 'toString', 'constructor']]),
    ]) for (const k of keys) enableOverride(proto, k);
    // Error subclasses each have their own .prototype; freezing only Error
    // leaves TypeError.prototype.then etc. writable. SuppressedError is
    // from the explicit-resource-management proposal (bun/JSC ship it).
    for (const C of [Promise, Object, Array, Function, globalThis.Iterator,
                     Map, Set, WeakMap, WeakSet,
                     String, Number, Boolean, Symbol, BigInt,
                     Date, RegExp, ArrayBuffer, DataView,
                     ...errorCtors,
                     typeof URL !== 'undefined' ? URL : undefined,
                    ].filter(Boolean)) {
      Object.freeze(C);
      Object.freeze(C.prototype);
    }
    // %TypedArray% (shared prototype of all typed arrays) + each concrete.
    for (const C of [Object.getPrototypeOf(Int8Array),
                     Int8Array, Uint8Array, Uint8ClampedArray,
                     Int16Array, Uint16Array, Int32Array, Uint32Array,
                     globalThis.Float16Array, Float32Array, Float64Array,
                     BigInt64Array, BigUint64Array].filter(Boolean)) {
      Object.freeze(C);
      Object.freeze(C.prototype);
    }
    // %AsyncFunction%, %GeneratorFunction%, %AsyncGeneratorFunction% and
    // their .prototype are not reachable as globals \u2014 walk from instances.
    for (const f of [async()=>{}, function*(){}, async function*(){}]) {
      Object.freeze(f.constructor);
      Object.freeze(f.constructor.prototype);
    }
    for (const C of [globalThis.DisposableStack, globalThis.AsyncDisposableStack,
                     globalThis.Intl].filter(Boolean)) {
      Object.freeze(C);
      if (C.prototype) Object.freeze(C.prototype);
    }
    // Namespace objects (no .prototype) \u2014 VM code could otherwise set
    // JSON.then/Math.then/Reflect.then and any host await on the namespace
    // object (or on a VM value that aliases it) becomes a thenable escape.
    // Proxy has no .prototype but freeze closes Proxy.revocable tampering.
    for (const ns of [JSON, Math, Reflect, Proxy]) Object.freeze(ns);
    Object.defineProperty(globalThis, 'then', {
      value: undefined, writable: false, configurable: false,
    });
    Object.defineProperty(globalThis, 'Error', {
      value: Error, writable: false, enumerable: false, configurable: false,
    });
    // Intl.* sub-constructors each have their own .prototype \u2014 freezing the
    // Intl namespace above does NOT freeze Intl.Collator.prototype etc.
    // Same own-property-.then escape shape as Promise.prototype.then if any
    // host code ever awaits an Intl.* instance.
    if (typeof Intl !== 'undefined') {
      for (const k of Object.getOwnPropertyNames(Intl)) {
        const C = Intl[k];
        if (typeof C === 'function') {
          Object.freeze(C);
          if (C.prototype) Object.freeze(C.prototype);
        }
      }
    }
    for (const it of [
      [][Symbol.iterator](),
      ''[Symbol.iterator](),
      new Map()[Symbol.iterator](),
      new Set()[Symbol.iterator](),
      'a'.matchAll(/a/g),
      // Iterator helpers (map/from) are stage-4 but guard for older runtimes.
      ...(typeof Iterator !== 'undefined' && Iterator.from ? [
        [].values().map(x=>x),
        // %WrapForValidIteratorPrototype% \u2014 Iterator.from(non-Iterator) wraps
        // via a distinct intrinsic prototype not reachable from any other path.
        Iterator.from({next:()=>({done:true})}),
      ] : []),
      (function*(){})(),
      (async function*(){})(),
      // %SegmentsPrototype% + %SegmentIteratorPrototype% \u2014 host for..of on a
      // VM Segments object would otherwise see a writable .then on the chain.
      ...(typeof Intl !== 'undefined' && Intl.Segmenter ? (s => [s, s[Symbol.iterator]()])(new Intl.Segmenter().segment('a')) : []),
    ]) {
      for (let p = Object.getPrototypeOf(it); p; p = Object.getPrototypeOf(p)) {
        Object.freeze(p);
      }
    }
    const freezeChain = o => {
      for (let p = o; p && !Object.isFrozen(p); p = Object.getPrototypeOf(p)) Object.freeze(p);
    };
    const freezeHeldBy = holder => {
      for (const k of Object.getOwnPropertyNames(holder)) {
        const { value } = Object.getOwnPropertyDescriptor(holder, k);
        if (!(value instanceof Object) || value === globalThis) continue;
        if (typeof value === 'function' && !value.prototype) continue;
        freezeChain(value);
        freezeChain(value.prototype);
        if (holder === globalThis && typeof value === 'object') freezeHeldBy(value);
      }
    };
    ${t==="all"?"freezeHeldBy(globalThis);":""}
    }

// --- standInTrap (offset 174630263) ---
function standInTrap(...a) { return plain(apply(trap, handler, a)) };
        }

// --- checkedLength (offset 174643432) ---
function checkedLength(v) {
        let len
        try { len = v.length } catch (e) {
          lost(e)
          throw new _Error('unable to read array length across the workflow VM boundary')
        }
        if (typeof len !== 'number' || !_isSafeInteger(len)) {
          throw capErr('array length is not a safe integer across the workflow VM boundary')
        }
        ${a}
        return len
      }
      const copy = (rootVal, found) => {
        if (typeof rootVal === 'function') return undefined
        if (rootVal === null || typeof rootVal !== 'object') return rootVal
        const seen = new _WeakMap()
        let childKeys = null, childLength = 0
        ${i}
        function make(v, depth) {
          if (depth > ${t?rSr:u7e}) {
            throw capErr('${t?C8t:Z0t}')
          }
          if (_isArray(v)) {
            ${r?"const out = []; seen.set(v, out)":""}
            const len = checkedLength(v)
            ${w}
            ${r?"":"const out = []; seen.set(v, out)"}
            childKeys = null; childLength = len
            return out
          }
          const out = {}; seen.set(v, out)
          childLength = 0
          ${v}
          let ks; try { ks = _keys(v) } catch (e) { lost(e); return out }
          childKeys = ks; childLength = ks.length
          return out
        }
        const root = make(rootVal, 1)
        let src = rootVal, out = root, keys = childKeys, len = childLength, i = 0, depth = 1
        let own = null, below = null
        for (;;) {
          if (i >= len) {
            if (below === null) return root
            own = below; below = own.below
            src = own.src; out = own.out; keys = own.keys; len = own.len; i = own.i; depth = own.depth
            continue
          }
          const at = i++
          let down = null, made
          if (keys === null) {
            try {
              const vi = src[at]
              if (vi === null || typeof vi !== 'object') { out[at] = typeof vi === 'function' ? undefined : vi; continue }
              const hit = seen.get(vi)
              if (hit !== undefined) { out[at] = hit; continue }
              made = out[at] = make(vi, depth + 1)
              down = vi
            } catch (e) { lost(e); out[at] = undefined; continue }
          } else {
            const k = keys[at]
            ${s==="carried"?"":"if (k === '__proto__') continue"}
            try {
              const vk = src[k]
              if (typeof vk === 'function') continue
              made = vk
              if (vk !== null && typeof vk === 'object') {
                const hit = seen.get(vk)
                if (hit !== undefined) made = hit
                else { made = make(vk, depth + 1); down = vk }
              }
              _defineProperty(out, k, { value: made, writable: true, enumerable: true, configurable: true })
            } catch (e) { lost(e); continue }
          }
          if (down === null || childLength === 0) continue
          if (own === null) own = { src, out, keys, len, i, depth, below }
          else own.i = i
          below = own; own = null
          src = down; out = made; keys = childKeys; len = childLength; i = 0; depth = depth + 1
        }
      }`}

// --- make (offset 174644123) ---
function make(v, depth) {
          if (depth > ${t?rSr:u7e}) {
            throw capErr('${t?C8t:Z0t}')
          }
          if (_isArray(v)) {
            ${r?"const out = []; seen.set(v, out)":""}
            const len = checkedLength(v)
            ${w}
            ${r?"":"const out = []; seen.set(v, out)"}
            childKeys = null; childLength = len
            return out
          }
          const out = {}; seen.set(v, out)
          childLength = 0
          ${v}
          let ks; try { ks = _keys(v) } catch (e) { lost(e); return out }
          childKeys = ks; childLength = ks.length
          return out
        }
        const root = make(rootVal, 1)
        let src = rootVal, out = root, keys = childKeys, len = childLength, i = 0, depth = 1
        let own = null, below = null
        for (;;) {
          if (i >= len) {
            if (below === null) return root
            own = below; below = own.below
            src = own.src; out = own.out; keys = own.keys; len = own.len; i = own.i; depth = own.depth
            continue
          }
          const at = i++
          let down = null, made
          if (keys === null) {
            try {
              const vi = src[at]
              if (vi === null || typeof vi !== 'object') { out[at] = typeof vi === 'function' ? undefined : vi; continue }
              const hit = seen.get(vi)
              if (hit !== undefined) { out[at] = hit; continue }
              made = out[at] = make(vi, depth + 1)
              down = vi
            } catch (e) { lost(e); out[at] = undefined; continue }
          } else {
            const k = keys[at]
            ${s==="carried"?"":"if (k === '__proto__') continue"}
            try {
              const vk = src[k]
              if (typeof vk === 'function') continue
              made = vk
              if (vk !== null && typeof vk === 'object') {
                const hit = seen.get(vk)
                if (hit !== undefined) made = hit
                else { made = make(vk, depth + 1); down = vk }
              }
              _defineProperty(out, k, { value: made, writable: true, enumerable: true, configurable: true })
            } catch (e) { lost(e); continue }
          }
          if (down === null || childLength === 0) continue
          if (own === null) own = { src, out, keys, len, i, depth, below }
          else own.i = i
          below = own; own = null
          src = down; out = made; keys = childKeys; len = childLength; i = 0; depth = depth + 1
        }
      }

// --- textOf (offset 174648188) ---
function textOf(made) {
        const levels = new _WeakMap()
        let left = ${e.textChars}, objectsLeft = ${e.textObjects}, itemsLeft = ${e.longItems}
        const text = _stringify(made, function (key, value) {
          left -= 1 + (_isArray(this) ? 0 : key.length) + (typeof value === 'string' ? value.length : 1)
          if (left < 0) throw capErr('${c7e.textChars}')
          if (value !== null && typeof value === 'object') {
            if (--objectsLeft < 0) throw capErr('${c7e.textObjects}')
            if (_isArray(value) && value.length > ${e_} && (itemsLeft -= value.length) < 0) throw capErr('${c7e.longItems}')
            const level = (levels.get(this) ?? 0) + 1
            if (level > ${e.textLevels}) throw capErr('${c7e.textLevels}')
            levels.set(value, level)
          }
          return value
        })
        if (text.length > ${e.textChars}) throw capErr('${c7e.textChars}')
        return text
      }
      return (v) => {
        try {
          const found = { __proto__: null, hasLongList: false }
          const made = copy(v, found)
          return typeof made === 'string' || found.hasLongList ? textOf(made) : made
        } catch (e) {
          // Only the walk's and the engine's own errors get here.
          return '${ZHi}' + _ownDescriptor(e, 'message').value
        }
      }
    }

// --- m (offset 174671434) ---
function m(){if(i(),e?.throwOnAbort||e?.abortError)n(e.abortError?.()??Error("aborted"));else r()}o?.addEventListener("abort",m,{once:!0})}

// --- r (offset 174703214) ---
function r(){let o=n(),i=t.get(o);if(i)return i.value;let s=e();return t.set(o,{value:s}),s}return Object.assign(r,{cache:t})}

// --- mo (offset 174910145) ---
function mo(e){return e.replace(Kbl," ")}function PH(e){return e.replace(fe,(n)=>Array.from({length:n.length},(t,r)=>`\\u${n.charCodeAt(r).toString(16).padStart(4,"0")}`).join(""))}function gTe(e){return gb(hr(e)).replace(I," ")}function Na(e,n){let t=gTe(e);if(n?.drop)t=t.replace(n.drop,"");if(t=t.replace(/\s+/g," ").trim(),n?.maxCodeUnits!==void 0)t=oe(t,n.maxCodeUnits).trim();return t}function I3n(e,{maxCodeUnits:n,maxLines:t}){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=r.slice(0,t).map((u)=>gTe(u.replace(/\t/g," "))).join(`
`);return{text:oe(i,n).replace(/\n+$/,""),truncated:r.length>t||i.length>n}}function ofc(e){return Na(e)===e}var C=8192;function dIs(e,n){let t=e;if(e.length>C){let u=e.length-C,s=e.slice(u).search(/[\r\n]/);if(s!==-1)t=e.slice(u+s+1);else{let o=Math.max(e.lastIndexOf(`
`),e.lastIndexOf("\r"))+1;t=oe(e.slice(o,o+C+1),C)}}let r=t.split(/\r?\n/),i=[];for(let u=r.length-1;u>=0&&i.length<n;u--){let s=r[u].split("\r");for(let o=s.length-1;o>=0;o--){let c=Na(s[o],{maxCodeUnits:512});if(c!==""){i.push(c);break}}}return i.reverse()}var _J=255;function fv(e){return U(e,_J)}function lkn(e){return U(e,S)}function U(e,n){let t=Na(e,{drop:/[`<>]/g}).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :");return oe(t,n).trim()}var mbt=2048,cIs=/[`\[\]<>]/g;function ppe(e){let n=Na(e).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :").replace(/</g,"< ").replace(/\s+/g," ").trim();return oe(n,mbt).trim()}function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- PH (offset 174910186) ---
function PH(e){return e.replace(fe,(n)=>Array.from({length:n.length},(t,r)=>`\\u${n.charCodeAt(r).toString(16).padStart(4,"0")}`).join(""))}function gTe(e){return gb(hr(e)).replace(I," ")}function Na(e,n){let t=gTe(e);if(n?.drop)t=t.replace(n.drop,"");if(t=t.replace(/\s+/g," ").trim(),n?.maxCodeUnits!==void 0)t=oe(t,n.maxCodeUnits).trim();return t}function I3n(e,{maxCodeUnits:n,maxLines:t}){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=r.slice(0,t).map((u)=>gTe(u.replace(/\t/g," "))).join(`
`);return{text:oe(i,n).replace(/\n+$/,""),truncated:r.length>t||i.length>n}}function ofc(e){return Na(e)===e}var C=8192;function dIs(e,n){let t=e;if(e.length>C){let u=e.length-C,s=e.slice(u).search(/[\r\n]/);if(s!==-1)t=e.slice(u+s+1);else{let o=Math.max(e.lastIndexOf(`
`),e.lastIndexOf("\r"))+1;t=oe(e.slice(o,o+C+1),C)}}let r=t.split(/\r?\n/),i=[];for(let u=r.length-1;u>=0&&i.length<n;u--){let s=r[u].split("\r");for(let o=s.length-1;o>=0;o--){let c=Na(s[o],{maxCodeUnits:512});if(c!==""){i.push(c);break}}}return i.reverse()}var _J=255;function fv(e){return U(e,_J)}function lkn(e){return U(e,S)}function U(e,n){let t=Na(e,{drop:/[`<>]/g}).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :");return oe(t,n).trim()}var mbt=2048,cIs=/[`\[\]<>]/g;function ppe(e){let n=Na(e).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :").replace(/</g,"< ").replace(/\s+/g," ").trim();return oe(n,mbt).trim()}function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- gTe (offset 174910326) ---
function gTe(e){return gb(hr(e)).replace(I," ")}function Na(e,n){let t=gTe(e);if(n?.drop)t=t.replace(n.drop,"");if(t=t.replace(/\s+/g," ").trim(),n?.maxCodeUnits!==void 0)t=oe(t,n.maxCodeUnits).trim();return t}function I3n(e,{maxCodeUnits:n,maxLines:t}){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=r.slice(0,t).map((u)=>gTe(u.replace(/\t/g," "))).join(`
`);return{text:oe(i,n).replace(/\n+$/,""),truncated:r.length>t||i.length>n}}function ofc(e){return Na(e)===e}var C=8192;function dIs(e,n){let t=e;if(e.length>C){let u=e.length-C,s=e.slice(u).search(/[\r\n]/);if(s!==-1)t=e.slice(u+s+1);else{let o=Math.max(e.lastIndexOf(`
`),e.lastIndexOf("\r"))+1;t=oe(e.slice(o,o+C+1),C)}}let r=t.split(/\r?\n/),i=[];for(let u=r.length-1;u>=0&&i.length<n;u--){let s=r[u].split("\r");for(let o=s.length-1;o>=0;o--){let c=Na(s[o],{maxCodeUnits:512});if(c!==""){i.push(c);break}}}return i.reverse()}var _J=255;function fv(e){return U(e,_J)}function lkn(e){return U(e,S)}function U(e,n){let t=Na(e,{drop:/[`<>]/g}).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :");return oe(t,n).trim()}var mbt=2048,cIs=/[`\[\]<>]/g;function ppe(e){let n=Na(e).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :").replace(/</g,"< ").replace(/\s+/g," ").trim();return oe(n,mbt).trim()}function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- Na (offset 174910374) ---
function Na(e,n){let t=gTe(e);if(n?.drop)t=t.replace(n.drop,"");if(t=t.replace(/\s+/g," ").trim(),n?.maxCodeUnits!==void 0)t=oe(t,n.maxCodeUnits).trim();return t}function I3n(e,{maxCodeUnits:n,maxLines:t}){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=r.slice(0,t).map((u)=>gTe(u.replace(/\t/g," "))).join(`
`);return{text:oe(i,n).replace(/\n+$/,""),truncated:r.length>t||i.length>n}}function ofc(e){return Na(e)===e}var C=8192;function dIs(e,n){let t=e;if(e.length>C){let u=e.length-C,s=e.slice(u).search(/[\r\n]/);if(s!==-1)t=e.slice(u+s+1);else{let o=Math.max(e.lastIndexOf(`
`),e.lastIndexOf("\r"))+1;t=oe(e.slice(o,o+C+1),C)}}let r=t.split(/\r?\n/),i=[];for(let u=r.length-1;u>=0&&i.length<n;u--){let s=r[u].split("\r");for(let o=s.length-1;o>=0;o--){let c=Na(s[o],{maxCodeUnits:512});if(c!==""){i.push(c);break}}}return i.reverse()}var _J=255;function fv(e){return U(e,_J)}function lkn(e){return U(e,S)}function U(e,n){let t=Na(e,{drop:/[`<>]/g}).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :");return oe(t,n).trim()}var mbt=2048,cIs=/[`\[\]<>]/g;function ppe(e){let n=Na(e).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :").replace(/</g,"< ").replace(/\s+/g," ").trim();return oe(n,mbt).trim()}function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- I3n (offset 174910536) ---
function I3n(e,{maxCodeUnits:n,maxLines:t}){let r=e.replace(/\r\n?/g,`
`).split(`
`),i=r.slice(0,t).map((u)=>gTe(u.replace(/\t/g," "))).join(`
`);return{text:oe(i,n).replace(/\n+$/,""),truncated:r.length>t||i.length>n}}function ofc(e){return Na(e)===e}var C=8192;function dIs(e,n){let t=e;if(e.length>C){let u=e.length-C,s=e.slice(u).search(/[\r\n]/);if(s!==-1)t=e.slice(u+s+1);else{let o=Math.max(e.lastIndexOf(`
`),e.lastIndexOf("\r"))+1;t=oe(e.slice(o,o+C+1),C)}}let r=t.split(/\r?\n/),i=[];for(let u=r.length-1;u>=0&&i.length<n;u--){let s=r[u].split("\r");for(let o=s.length-1;o>=0;o--){let c=Na(s[o],{maxCodeUnits:512});if(c!==""){i.push(c);break}}}return i.reverse()}var _J=255;function fv(e){return U(e,_J)}function lkn(e){return U(e,S)}function U(e,n){let t=Na(e,{drop:/[`<>]/g}).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :");return oe(t,n).trim()}var mbt=2048,cIs=/[`\[\]<>]/g;function ppe(e){let n=Na(e).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :").replace(/</g,"< ").replace(/\s+/g," ").trim();return oe(n,mbt).trim()}function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- ofc (offset 174910755) ---
function ofc(e){return Na(e)===e}var C=8192;function dIs(e,n){let t=e;if(e.length>C){let u=e.length-C,s=e.slice(u).search(/[\r\n]/);if(s!==-1)t=e.slice(u+s+1);else{let o=Math.max(e.lastIndexOf(`
`),e.lastIndexOf("\r"))+1;t=oe(e.slice(o,o+C+1),C)}}let r=t.split(/\r?\n/),i=[];for(let u=r.length-1;u>=0&&i.length<n;u--){let s=r[u].split("\r");for(let o=s.length-1;o>=0;o--){let c=Na(s[o],{maxCodeUnits:512});if(c!==""){i.push(c);break}}}return i.reverse()}var _J=255;function fv(e){return U(e,_J)}function lkn(e){return U(e,S)}function U(e,n){let t=Na(e,{drop:/[`<>]/g}).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :");return oe(t,n).trim()}var mbt=2048,cIs=/[`\[\]<>]/g;function ppe(e){let n=Na(e).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :").replace(/</g,"< ").replace(/\s+/g," ").trim();return oe(n,mbt).trim()}function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- dIs (offset 174910799) ---
function dIs(e,n){let t=e;if(e.length>C){let u=e.length-C,s=e.slice(u).search(/[\r\n]/);if(s!==-1)t=e.slice(u+s+1);else{let o=Math.max(e.lastIndexOf(`
`),e.lastIndexOf("\r"))+1;t=oe(e.slice(o,o+C+1),C)}}let r=t.split(/\r?\n/),i=[];for(let u=r.length-1;u>=0&&i.length<n;u--){let s=r[u].split("\r");for(let o=s.length-1;o>=0;o--){let c=Na(s[o],{maxCodeUnits:512});if(c!==""){i.push(c);break}}}return i.reverse()}var _J=255;function fv(e){return U(e,_J)}function lkn(e){return U(e,S)}function U(e,n){let t=Na(e,{drop:/[`<>]/g}).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :");return oe(t,n).trim()}var mbt=2048,cIs=/[`\[\]<>]/g;function ppe(e){let n=Na(e).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :").replace(/</g,"< ").replace(/\s+/g," ").trim();return oe(n,mbt).trim()}function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- fv (offset 174911220) ---
function fv(e){return U(e,_J)}function lkn(e){return U(e,S)}function U(e,n){let t=Na(e,{drop:/[`<>]/g}).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :");return oe(t,n).trim()}var mbt=2048,cIs=/[`\[\]<>]/g;function ppe(e){let n=Na(e).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :").replace(/</g,"< ").replace(/\s+/g," ").trim();return oe(n,mbt).trim()}function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- lkn (offset 174911250) ---
function lkn(e){return U(e,S)}function U(e,n){let t=Na(e,{drop:/[`<>]/g}).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :");return oe(t,n).trim()}var mbt=2048,cIs=/[`\[\]<>]/g;function ppe(e){let n=Na(e).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :").replace(/</g,"< ").replace(/\s+/g," ").trim();return oe(n,mbt).trim()}function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- U (offset 174911280) ---
function U(e,n){let t=Na(e,{drop:/[`<>]/g}).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :");return oe(t,n).trim()}var mbt=2048,cIs=/[`\[\]<>]/g;function ppe(e){let n=Na(e).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :").replace(/</g,"< ").replace(/\s+/g," ").trim();return oe(n,mbt).trim()}function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- ppe (offset 174911466) ---
function ppe(e){let n=Na(e).replace(/\]\(/g,"] (").replace(/!\[/g,"! [").replace(/\]\[/g,"] [").replace(/\]:/g,"] :").replace(/</g,"< ").replace(/\s+/g," ").trim();return oe(n,mbt).trim()}function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- j8 (offset 174911654) ---
function j8(e){return e.replace(/[\u007F-\u009F\u2028\u2029\p{Cf}]/gu,SF)}function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- SF (offset 174911728) ---
function SF(e){return e.split("").map((n)=>"\\u"+n.charCodeAt(0).toString(16).padStart(4,"0")).join("")}
export{Fn,hkr,jNt,aIo,Zuc,pTe,kat,mTe,rIs,Wbl,efc,JUi,sIs,tfc,hTe,Gbl,Oq,skn,nfc,vee,q$,iIs,gkr,qoe,pbt,P3n,RIe,N5,hp,yF,Vh,aIs,q9t,QUi,Yoe,O3n,hb,sXe,ZUi,lIo,lIs,WNt,$k,iXe,zbl,bS,du,Y9t,ikn,Y$,h_,akn,Kbl,mo,PH,gTe,Na,I3n,ofc,dIs,_J,fv,lkn,mbt,cIs,ppe,j8,SF};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- H (offset 174912285) ---
function H(r,t){let n=r[t];if(n===void 0){let e=TypeError("Read an index that holds nothing");throw Error.captureStackTrace?.(e,H),e}return n}
export{H};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{H}from"/$bunfs/root/chunk-z0nc8eya.js";function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- Dl (offset 174912676) ---
function Dl(n){return H(n,n.length-1)}function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- fk (offset 174912714) ---
function fk(n){let t=H(n,0);return n.shift(),t}function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- W8 (offset 174912761) ---
function W8(n){let t=Dl(n);return n.pop(),t}
export{Dl,fk,W8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{cu,oi,oe,Be}from"/$bunfs/root/chunk-s91452mx.js";import{hb,sXe,lIo,lIs,WNt,du}from"/$bunfs/root/chunk-tece53qa.js";import{W8}from"/$bunfs/root/chunk-cnbfcsa0.js";import{H}from"/$bunfs/root/chunk-z0nc8eya.js";import{EMs}from"/$bunfs/root/chunk-7pe2gqk0.js";function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- G (offset 174913278) ---
function G(e){let t=new Int32Array(e.length);for(let n=0;n<e.length;n++)t[n]=n;return{text:e,origin:t}}function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- le (offset 174913381) ---
function le(e,t,n){let s=[];for(let r of e.text.matchAll(t)){let{keep:i,insert:o,keepEnd:c=0}=n(r),a=r.index??0,l=r[0].length,u=Math.min(Math.max(i|0,0),l),g=Math.min(Math.max(c|0,0),l-u);s.push([a+u,a+l-g,o])}return F(e,s)}function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- F (offset 174913605) ---
function F(e,t){if(t.length===0)return e;let{text:n,origin:s}=e,r=n.length;for(let[l,u,g]of t)r+=g.length-(u-l);let i=new Int32Array(r),o=[],c=0,a=0;for(let[l,u,g]of t)o.push(n.slice(c,l)),i.set(s.subarray(c,l),a),a+=l-c,o.push(g),i.fill(-1,a,a+g.length),a+=g.length,c=u;return o.push(n.slice(c)),i.set(s.subarray(c),a),{text:o.join(""),origin:i}}function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- ue (offset 174913952) ---
function ue(e,t,n){return{text:e.text.slice(t,n),origin:e.origin.slice(t,n)}}function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- fpe (offset 174914029) ---
function fpe(e){let t=0;while(t<e.length&&e.charCodeAt(t)<=32)t++;let n=e.slice(t),s=/^([A-Za-z0-9][A-Za-z0-9+.-]*):\/\//.exec(n),r=s?.[1]?.toLowerCase(),i=s?n.slice(s[0].length):n,o=i.indexOf(":"),c=i.indexOf("/");if(!(r!==void 0?r!=="file":o!==-1&&(c===-1||o<c)&&!/^[A-Za-z]:/.test(i))){let h=s?N(i):i;return h.includes("@[")||h.startsWith("[")}let l=N(i),u=s?/^(?:[^@/?#\\[\]]+@)?(\[[0-9A-Fa-f:.]+\])(?::\d*)?(?=\/|$)/.exec(l):/^[^@:/[\]]+@(\[[0-9A-Fa-f:.]+\])(?=:)/.exec(l),g=u!==null&&!!$Nt(`ssh://${u[1]}/`)?.hostname;return/[[\]]/.test(l.slice(g?u[0].length:0))}function $Nt(e){try{return new URL(e)}catch{return null}}function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- N (offset 174914655) ---
function N(e){return e.replace(/%([0-9A-Fa-f]{2})/g,(t,n)=>{let s=parseInt(n,16);return s===0?t:String.fromCharCode(s)})}function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- TIe (offset 174914776) ---
function TIe(e,{asRewritten:t=!1}={}){let n=e.trimStart(),s=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(s){let r=s[1]?.toLowerCase();if(r==="file")return null;if(r==="http"||r==="https"){let i=$Nt(n);return i?.hostname?{host:i.hostname,path:i.pathname}:null}return ve(sIo(n.slice(s[0].length)),"/")}return ve(t?sIo(n):n,":")}function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- Ue (offset 174915102) ---
function Ue(e,t){let n=e.indexOf("@["),s=n===-1?0:n+1,r=e[s]==="["?s:-1,i=r===-1?-1:e.indexOf("]",r+1),o=e.indexOf(t,i===-1?0:i+1);return{open:r,close:i,cut:o}}function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- ve (offset 174915262) ---
function ve(e,t){let{open:n,close:s,cut:r}=Ue(e,t),i=n===-1?0:n,o=e.indexOf("/");if(t===":"&&(r===-1||o!==-1&&o<e.indexOf(":")))return null;let c=r===-1?"":e.slice(t===":"?r+1:r);if(s!==-1){let g=e.slice(s+1,r===-1?e.length:r),h=e.slice(0,i)+e.slice(i+1,s),A=Ne(g)!==g?h:Ne(h),f=A.slice(A.lastIndexOf("@")+1),p=$Nt(`ssh://[${f}]/`)?.hostname;return f?{host:p||f,path:c}:null}let a=r===-1?e:e.slice(0,r),l=a.slice(a.lastIndexOf("@")+1);if(l.startsWith("["))return null;let u=t==="/"?l.replace(/:\d*$/,""):l;return u?{host:u,path:c}:null}function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- Me (offset 174915798) ---
function Me(e){let{text:t,from:n}=Ct(e),{close:s,cut:r}=Ue(t,"/"),i=r===-1?t.length:r,o=[],c=(a,l)=>{let u=t.lastIndexOf("@",l-1);if(u>=a)o.push([n(a),n(u)])};if(s===-1)c(0,i);else c(0,s),c(s+1,i);return o}function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- sIo (offset 174916004) ---
function sIo(e){return e.replace(/(?:%(?!00)[0-9A-Fa-f]{2})+/g,(t)=>{try{return decodeURIComponent(t)}catch{return N(t)}})}function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- Ct (offset 174916127) ---
function Ct(e){if(!e.includes("%"))return{text:e,from:(r)=>r};let t=[],n="",s=0;for(let r of e.matchAll(/(?:%(?!00)[0-9A-Fa-f]{2})+/g)){for(let l=s;l<r.index;l++)t.push(l);n+=e.slice(s,r.index);let i,o;try{i=decodeURIComponent(r[0]),o=Array.from(i,(l)=>{let u=l.codePointAt(0);return u<128?1:u<2048?2:u<65536?3:4})}catch{i=N(r[0]),o=Array.from(i,()=>1)}let c=r.index,a=0;for(let l of o){let u=i.codePointAt(a)>65535?2:1;for(let g=0;g<u;g++)t.push(c);a+=u,c+=3*l}n+=i,s=r.index+r[0].length}for(let r=s;r<=e.length;r++)t.push(r);return{text:n+e.slice(s),from:(r)=>t[r]}}function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- Ne (offset 174916695) ---
function Ne(e){let t=e.indexOf(":"),n=e.slice(t+1);if(t===-1||!/^[ \t\n\v\f\r]*[+-]?\d+$/.test(n))return e;let s=Number.parseInt(n.trim(),10);return s>=0&&s<65536?e.slice(0,t):e}var Ot=/\s/g,Lt=/[\n\r\u2028\u2029]/g,Dt=/(?:@|%40)(?:\[|%5B)/gi,Kt=/^(?:\[|%5B)/i,vt=/\]|%5D/gi,Nbl=/(?:^|[^A-Za-z0-9+.-])(?:https?|wss?|ftps?)$/i,He=/(?:^|[^A-Za-z0-9+.-])(?:ssh|git|git\+ssh|ssh\+git)$/i,Nt=/[,;|&]/g,Ut=/(?:^|[^A-Za-z0-9+.-])[A-Za-z][A-Za-z0-9+.-]{0,31}$/,Mt=/["'`|,;&<>()[\]\\@/?#]|%40|%5B/i,Pt=/["'`]/,zt=/[;|&\n]/g,Ze=/\[REDACTED|\*\*\*:\*\*\*/g,Ge=`@|%40|${Ze.source}`,Bt=64,Wt=2048,Ht=/[\s"'`]/g;function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- de (offset 174917293) ---
function de(e){let t=[],n=b(e,Ht),s=0;for(let r=e.indexOf("://");r!==-1;){let i=r+3;if(r>=s&&He.test(e.slice(Math.max(0,r-8),r))){s=Math.min(n(i),i+Wt);for(let[o,c]of Me(e.slice(i,s)))t.push([i+o,i+c])}r=e.indexOf("://",i)}return t}function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- Kuc (offset 174917525) ---
function Kuc(e){return Fe(e).spans}function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- Fe (offset 174917560) ---
function Fe(e){let t=[],n=[];if(!e.includes("://"))return{spans:t,hostParts:n};let s=b(e,Ot),r=b(e,/\//g),i=fe(e,Dt),o=b(e,vt),c=b(e,/\//g),a=b(e,zt),l=b(e,/[/?#]/g),u=b(e,Nt),g=b(e,/@/g),h=b(e,/%40/gi),A=b(e,Ze),f=b(e,/[:%]/g),p=b(e,/["'`,;|&<>{}()]/g),y=We(e,!1),x=We(e,!0);for(let m=e.indexOf("://");m!==-1;){let d=m+3,L=e.indexOf("://",d),S=s(d),W=g(d),I;if(Nbl.test(e.slice(Math.max(0,m-8),m))){let R=Math.min(l(d),S),K=Math.min(u(d),R);if(I=W<R?Math.max(y(d,R),x(W,R)):Math.max(y(d,Math.min(r(d),S)),x(d,K)),I<=d){let v=Math.min(R,a(d));n.push({start:d,fieldEnd:Math.min(K,v),lastEncodedAt:x(d,v)})}}else{let R=Math.min(r(d),S),K=Math.min(S,L===-1?e.length:L),v=He.test(e.slice(Math.max(0,m-8),m)),Z=v?i(d):null,Le=v?Kt.exec(e.slice(d,d+3)):null,$t=[[Le!==null?d+Le[0].length:-1,K],[Z!==null&&Z.index<K?Z.index+Z[0].length:-1,S]];for(let[De,It]of $t){let Ke=De===-1?S:o(De);if(Ke<It)R=Math.max(R,Math.min(c(Ke),S))}I=Math.max(y(d,R),x(d,R))}if(I>d)t.push({start:d,end:I,separatorEnd:I+(e[I]==="@"?1:3),loginEnd:W<=I?W:Math.min(h(d),I)});else{let R=A(d);if(R>d&&R<Math.min(S,r(d),p(d))&&f(d)<R)t.push({start:d,end:R,separatorEnd:R,loginEnd:R})}m=L}return{spans:t,hostParts:n}}function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- Ve (offset 174918741) ---
function Ve(e,t){let{spans:n,hostParts:s}=Fe(e);if(n.length===0&&s.length===0)return[];let r=t(),i=b(e,/[\s"'>}|,;&`)\]]/g),o=b(e,/\s/g),c=[],a=[];for(let f of n)c.push({start:f.start,end:f.end,loginEnd:f.loginEnd}),a.push({...f,userinfo:f});let l=V(e,r);for(let f of s){let p=l(f.start)[0];if(p&&p.keyStart<f.fieldEnd&&e.slice(f.start,p.keyStart).includes("%")){let y=f.lastEncodedAt>p.keyStart?f.lastEncodedAt:p.valueStart;c.push({start:f.start,end:y,loginEnd:y}),a.push(y>p.valueStart?{start:f.start,end:y,userinfo:{start:f.start,end:y,separatorEnd:y+3,loginEnd:y}}:{start:f.start,end:y})}}if(a.length===0)return[];c.sort((f,p)=>f.start-p.start);let u=V(e,r),g=0;for(let f=0,p=u(f);p[0]!==void 0;){let y,x=null;for(let d of p)if(x=d.valueEnd(),x!==null){y=d;break}if(y===void 0||x===null){f=p[0].keyStart+1,p=u(f);continue}while(g<c.length&&H(c,g).start<=y.keyStart)g++;let m=c[g];if(m!==void 0&&m.start<x){let d=e[y.valueStart]??"",S=(d==='"'||d==="'")&&x-1>y.valueStart&&e[x-1]===d?Math.max(x,m.end):o(Math.max(x,m.end,i(m.loginEnd+1)));a.push({start:y.valueStart,end:S})}f=x,p=u(f)}let h={nextKey:V(e,r),plainKeys:V(e,r),nextLineEnd:b(e,Lt),span:0,lineEnd:-1,resumeAt:0,overflowEnd:Ft(e,()=>h.lineEnd)},A=[];for(let f of Yt(a)){let p=A.at(-1);A.push(p!==void 0&&f.start<p.end?ze(e,{start:W8(A).start,end:Math.max(p.end,f.end)},h):ze(e,f,h))}return A.map((f)=>f.userinfo?f:Vt(e,f))}

// --- Zt (offset 174920147) ---
function Zt(e){let t=Pe.get(e);if(!t)t={word:new RegExp(e.word,"gi"),notTail:new RegExp(`(?!${e.tail})[^]`,"gi"),separator:new RegExp(e.separator,"iy"),value:new RegExp(e.value,"iy")},Pe.set(e,t);return t}function V(e,t){let n=t.map((s)=>{let{word:r,notTail:i,separator:o,value:c}=Zt(s),a=fe(e,r),l=b(e,i),u=-1,g=-1,h=-1,A=null,f=(m)=>{if(m!==h)h=m,c.lastIndex=m,A=c.test(e)?c.lastIndex:null;return A},p=(m)=>{if(m!==u)u=m,o.lastIndex=m,g=o.test(e)?o.lastIndex:-1;return g},y=-1,x=null;return(m)=>{if(y!==-1&&m>=y&&(x===null||m<=x.keyStart))return x;y=m,x=null;for(let d=a(m);d!==null;){let L=d.index+d[0].length,S=p(s.tail?l(L):L);if(S!==-1){x={keyStart:d.index,valueStart:S,valueEnd:()=>f(S)};break}d=a(d.index+1)}return x}});return(s)=>{let r=[];for(let i of n){let o=i(s);if(o&&(!r[0]||o.keyStart<=r[0].keyStart))r=r[0]&&o.keyStart===r[0].keyStart?[...r,o]:[o]}return r}}function ze(e,t,n){if(t.userinfo&&Gt(e,t.userinfo,n))return t;let s=t.end;n.resumeAt=Math.max(n.resumeAt,t.start);for(let r=n.nextKey(n.resumeAt);r[0]!==void 0&&r[0].keyStart<s;){let i=r[0].keyStart;if(i>n.lineEnd){let l=n.nextLineEnd(i);n.span=Bt*(l-n.lineEnd),n.lineEnd=l}let o=null,c=r[0];for(let l of r)if(o=l.valueEnd(),o!==null){c=l;break}let a=o??c.valueStart;if(n.span-=a-i,n.span<0)return{start:t.start,end:Math.max(s,n.overflowEnd(t.start))};s=Math.max(s,a),n.resumeAt=c.valueStart,r=n.nextKey(n.resumeAt)}return s===t.end?t:{start:t.start,end:s}}function Gt(e,t,n){if(e[t.end]!=="@"||Mt.test(e.slice(t.start,t.end))||!Ut.test(e.slice(Math.max(0,t.start-36),t.start-3)))return!1;for(let s=n.plainKeys(t.start);s[0]!==void 0&&s[0].keyStart<t.end;s=n.plainKeys(s[0].keyStart+1))if(s.some((r)=>r.valueStart===t.end))return!1;return!0}function Ft(e,t){let n=b(e,/["'`]/g),s=-1,r=e.length;return(i)=>{if(t()!==s)s=t(),r=n(i)<s?e.length:s;return r}}function Vt(e,t){let n=e[t.end-1];if(n===void 0||!Pt.test(n))return t;return(e.slice(t.start,t.end).split(n).length-1)%2===1?{start:t.start,end:t.end-1}:t}function Yt(e){e.sort((n,s)=>n.start-s.start||s.end-n.end);let t=[];for(let n of e){let s=t.at(-1);if(s===void 0||n.start>=s.end)t.push(n);else t[t.length-1]={start:s.start,end:Math.max(s.end,n.end)}}return t}function b(e,t){let n=fe(e,t);return(s)=>n(s)?.index??e.length}function fe(e,t){let n=-1,s=null;return(r)=>{if(n===-1||r<n||s!==null&&r>s.index)t.lastIndex=r,s=t.exec(e),n=r;return s}}function We(e,t){let n=t?"%40":"@",s=new Int32Array(16),r=0,i=0;return(o,c)=>{let a=Math.min(c,e.length)-n.length;while(i<=a){let h=e.indexOf(n,i);if(h===-1){i=e.length;break}if(r===s.length){let A=new Int32Array(r*2);A.set(s),s=A}s[r++]=h,i=h+1}let l=0,u=r;while(l<u){let h=l+u>>>1;if(s[h]<=a)l=h+1;else u=h}let g=l===0?-1:s[l-1];return g>=o?g:-1}}class ge{heads=new Uint32Array(1024);rows=Array(1024);takesEveryText=!1;constructor(e,t){for(let[n,s]of[[e,!1],[t,!0]])for(let r of n){let i=Jt(r);this.takesEveryText||=i===null;for(let o of i??[]){let c=(o.charCodeAt(0)&31)<<5|o.charCodeAt(1)&31;this.heads[c]|=o.length===2?4294967295:1<<(o.charCodeAt(2)&31),(this.rows[c]??=[]).push({text:s?o.toLowerCase():o,isAnyCase:s})}}}test(e){if(this.takesEveryText)return!0;let{heads:t}=this,{length:n}=e,s=0;for(let r=0;r<n;r++){let i=e.charCodeAt(r);if(i>127||(t[s]>>>(i&31)&1)!==0&&this.standsAt(s,e,r-2))return!0;s=(s<<5|i&31)&1023}return t[s]===4294967295&&this.standsAt(s,e,n-2)}standsAt(e,t,n){for(let s of this.rows[e]){let r=s.text.length-1;while(r>=0){let i=t.charCodeAt(n+r);if((s.isAnyCase&&i>=65&&i<=90?i+32:i)!==s.text.charCodeAt(r))break;r--}if(r<0)return!0}return!1}}function Jt(e){let t={source:e,at:0},n=Ye(t);return n!==null&&t.at===e.length&&n.every((s)=>s.length>=2)?n:null}function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- V (offset 174920352) ---
function V(e,t){let n=t.map((s)=>{let{word:r,notTail:i,separator:o,value:c}=Zt(s),a=fe(e,r),l=b(e,i),u=-1,g=-1,h=-1,A=null,f=(m)=>{if(m!==h)h=m,c.lastIndex=m,A=c.test(e)?c.lastIndex:null;return A},p=(m)=>{if(m!==u)u=m,o.lastIndex=m,g=o.test(e)?o.lastIndex:-1;return g},y=-1,x=null;return(m)=>{if(y!==-1&&m>=y&&(x===null||m<=x.keyStart))return x;y=m,x=null;for(let d=a(m);d!==null;){let L=d.index+d[0].length,S=p(s.tail?l(L):L);if(S!==-1){x={keyStart:d.index,valueStart:S,valueEnd:()=>f(S)};break}d=a(d.index+1)}return x}});return(s)=>{let r=[];for(let i of n){let o=i(s);if(o&&(!r[0]||o.keyStart<=r[0].keyStart))r=r[0]&&o.keyStart===r[0].keyStart?[...r,o]:[o]}return r}}function ze(e,t,n){if(t.userinfo&&Gt(e,t.userinfo,n))return t;let s=t.end;n.resumeAt=Math.max(n.resumeAt,t.start);for(let r=n.nextKey(n.resumeAt);r[0]!==void 0&&r[0].keyStart<s;){let i=r[0].keyStart;if(i>n.lineEnd){let l=n.nextLineEnd(i);n.span=Bt*(l-n.lineEnd),n.lineEnd=l}let o=null,c=r[0];for(let l of r)if(o=l.valueEnd(),o!==null){c=l;break}let a=o??c.valueStart;if(n.span-=a-i,n.span<0)return{start:t.start,end:Math.max(s,n.overflowEnd(t.start))};s=Math.max(s,a),n.resumeAt=c.valueStart,r=n.nextKey(n.resumeAt)}return s===t.end?t:{start:t.start,end:s}}function Gt(e,t,n){if(e[t.end]!=="@"||Mt.test(e.slice(t.start,t.end))||!Ut.test(e.slice(Math.max(0,t.start-36),t.start-3)))return!1;for(let s=n.plainKeys(t.start);s[0]!==void 0&&s[0].keyStart<t.end;s=n.plainKeys(s[0].keyStart+1))if(s.some((r)=>r.valueStart===t.end))return!1;return!0}function Ft(e,t){let n=b(e,/["'`]/g),s=-1,r=e.length;return(i)=>{if(t()!==s)s=t(),r=n(i)<s?e.length:s;return r}}function Vt(e,t){let n=e[t.end-1];if(n===void 0||!Pt.test(n))return t;return(e.slice(t.start,t.end).split(n).length-1)%2===1?{start:t.start,end:t.end-1}:t}function Yt(e){e.sort((n,s)=>n.start-s.start||s.end-n.end);let t=[];for(let n of e){let s=t.at(-1);if(s===void 0||n.start>=s.end)t.push(n);else t[t.length-1]={start:s.start,end:Math.max(s.end,n.end)}}return t}function b(e,t){let n=fe(e,t);return(s)=>n(s)?.index??e.length}function fe(e,t){let n=-1,s=null;return(r)=>{if(n===-1||r<n||s!==null&&r>s.index)t.lastIndex=r,s=t.exec(e),n=r;return s}}function We(e,t){let n=t?"%40":"@",s=new Int32Array(16),r=0,i=0;return(o,c)=>{let a=Math.min(c,e.length)-n.length;while(i<=a){let h=e.indexOf(n,i);if(h===-1){i=e.length;break}if(r===s.length){let A=new Int32Array(r*2);A.set(s),s=A}s[r++]=h,i=h+1}let l=0,u=r;while(l<u){let h=l+u>>>1;if(s[h]<=a)l=h+1;else u=h}let g=l===0?-1:s[l-1];return g>=o?g:-1}}class ge{heads=new Uint32Array(1024);rows=Array(1024);takesEveryText=!1;constructor(e,t){for(let[n,s]of[[e,!1],[t,!0]])for(let r of n){let i=Jt(r);this.takesEveryText||=i===null;for(let o of i??[]){let c=(o.charCodeAt(0)&31)<<5|o.charCodeAt(1)&31;this.heads[c]|=o.length===2?4294967295:1<<(o.charCodeAt(2)&31),(this.rows[c]??=[]).push({text:s?o.toLowerCase():o,isAnyCase:s})}}}test(e){if(this.takesEveryText)return!0;let{heads:t}=this,{length:n}=e,s=0;for(let r=0;r<n;r++){let i=e.charCodeAt(r);if(i>127||(t[s]>>>(i&31)&1)!==0&&this.standsAt(s,e,r-2))return!0;s=(s<<5|i&31)&1023}return t[s]===4294967295&&this.standsAt(s,e,n-2)}standsAt(e,t,n){for(let s of this.rows[e]){let r=s.text.length-1;while(r>=0){let i=t.charCodeAt(n+r);if((s.isAnyCase&&i>=65&&i<=90?i+32:i)!==s.text.charCodeAt(r))break;r--}if(r<0)return!0}return!1}}function Jt(e){let t={source:e,at:0},n=Ye(t);return n!==null&&t.at===e.length&&n.every((s)=>s.length>=2)?n:null}function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- ze (offset 174921022) ---
function ze(e,t,n){if(t.userinfo&&Gt(e,t.userinfo,n))return t;let s=t.end;n.resumeAt=Math.max(n.resumeAt,t.start);for(let r=n.nextKey(n.resumeAt);r[0]!==void 0&&r[0].keyStart<s;){let i=r[0].keyStart;if(i>n.lineEnd){let l=n.nextLineEnd(i);n.span=Bt*(l-n.lineEnd),n.lineEnd=l}let o=null,c=r[0];for(let l of r)if(o=l.valueEnd(),o!==null){c=l;break}let a=o??c.valueStart;if(n.span-=a-i,n.span<0)return{start:t.start,end:Math.max(s,n.overflowEnd(t.start))};s=Math.max(s,a),n.resumeAt=c.valueStart,r=n.nextKey(n.resumeAt)}return s===t.end?t:{start:t.start,end:s}}function Gt(e,t,n){if(e[t.end]!=="@"||Mt.test(e.slice(t.start,t.end))||!Ut.test(e.slice(Math.max(0,t.start-36),t.start-3)))return!1;for(let s=n.plainKeys(t.start);s[0]!==void 0&&s[0].keyStart<t.end;s=n.plainKeys(s[0].keyStart+1))if(s.some((r)=>r.valueStart===t.end))return!1;return!0}function Ft(e,t){let n=b(e,/["'`]/g),s=-1,r=e.length;return(i)=>{if(t()!==s)s=t(),r=n(i)<s?e.length:s;return r}}function Vt(e,t){let n=e[t.end-1];if(n===void 0||!Pt.test(n))return t;return(e.slice(t.start,t.end).split(n).length-1)%2===1?{start:t.start,end:t.end-1}:t}function Yt(e){e.sort((n,s)=>n.start-s.start||s.end-n.end);let t=[];for(let n of e){let s=t.at(-1);if(s===void 0||n.start>=s.end)t.push(n);else t[t.length-1]={start:s.start,end:Math.max(s.end,n.end)}}return t}function b(e,t){let n=fe(e,t);return(s)=>n(s)?.index??e.length}function fe(e,t){let n=-1,s=null;return(r)=>{if(n===-1||r<n||s!==null&&r>s.index)t.lastIndex=r,s=t.exec(e),n=r;return s}}function We(e,t){let n=t?"%40":"@",s=new Int32Array(16),r=0,i=0;return(o,c)=>{let a=Math.min(c,e.length)-n.length;while(i<=a){let h=e.indexOf(n,i);if(h===-1){i=e.length;break}if(r===s.length){let A=new Int32Array(r*2);A.set(s),s=A}s[r++]=h,i=h+1}let l=0,u=r;while(l<u){let h=l+u>>>1;if(s[h]<=a)l=h+1;else u=h}let g=l===0?-1:s[l-1];return g>=o?g:-1}}class ge{heads=new Uint32Array(1024);rows=Array(1024);takesEveryText=!1;constructor(e,t){for(let[n,s]of[[e,!1],[t,!0]])for(let r of n){let i=Jt(r);this.takesEveryText||=i===null;for(let o of i??[]){let c=(o.charCodeAt(0)&31)<<5|o.charCodeAt(1)&31;this.heads[c]|=o.length===2?4294967295:1<<(o.charCodeAt(2)&31),(this.rows[c]??=[]).push({text:s?o.toLowerCase():o,isAnyCase:s})}}}test(e){if(this.takesEveryText)return!0;let{heads:t}=this,{length:n}=e,s=0;for(let r=0;r<n;r++){let i=e.charCodeAt(r);if(i>127||(t[s]>>>(i&31)&1)!==0&&this.standsAt(s,e,r-2))return!0;s=(s<<5|i&31)&1023}return t[s]===4294967295&&this.standsAt(s,e,n-2)}standsAt(e,t,n){for(let s of this.rows[e]){let r=s.text.length-1;while(r>=0){let i=t.charCodeAt(n+r);if((s.isAnyCase&&i>=65&&i<=90?i+32:i)!==s.text.charCodeAt(r))break;r--}if(r<0)return!0}return!1}}function Jt(e){let t={source:e,at:0},n=Ye(t);return n!==null&&t.at===e.length&&n.every((s)=>s.length>=2)?n:null}function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- Gt (offset 174921579) ---
function Gt(e,t,n){if(e[t.end]!=="@"||Mt.test(e.slice(t.start,t.end))||!Ut.test(e.slice(Math.max(0,t.start-36),t.start-3)))return!1;for(let s=n.plainKeys(t.start);s[0]!==void 0&&s[0].keyStart<t.end;s=n.plainKeys(s[0].keyStart+1))if(s.some((r)=>r.valueStart===t.end))return!1;return!0}function Ft(e,t){let n=b(e,/["'`]/g),s=-1,r=e.length;return(i)=>{if(t()!==s)s=t(),r=n(i)<s?e.length:s;return r}}function Vt(e,t){let n=e[t.end-1];if(n===void 0||!Pt.test(n))return t;return(e.slice(t.start,t.end).split(n).length-1)%2===1?{start:t.start,end:t.end-1}:t}function Yt(e){e.sort((n,s)=>n.start-s.start||s.end-n.end);let t=[];for(let n of e){let s=t.at(-1);if(s===void 0||n.start>=s.end)t.push(n);else t[t.length-1]={start:s.start,end:Math.max(s.end,n.end)}}return t}function b(e,t){let n=fe(e,t);return(s)=>n(s)?.index??e.length}function fe(e,t){let n=-1,s=null;return(r)=>{if(n===-1||r<n||s!==null&&r>s.index)t.lastIndex=r,s=t.exec(e),n=r;return s}}function We(e,t){let n=t?"%40":"@",s=new Int32Array(16),r=0,i=0;return(o,c)=>{let a=Math.min(c,e.length)-n.length;while(i<=a){let h=e.indexOf(n,i);if(h===-1){i=e.length;break}if(r===s.length){let A=new Int32Array(r*2);A.set(s),s=A}s[r++]=h,i=h+1}let l=0,u=r;while(l<u){let h=l+u>>>1;if(s[h]<=a)l=h+1;else u=h}let g=l===0?-1:s[l-1];return g>=o?g:-1}}class ge{heads=new Uint32Array(1024);rows=Array(1024);takesEveryText=!1;constructor(e,t){for(let[n,s]of[[e,!1],[t,!0]])for(let r of n){let i=Jt(r);this.takesEveryText||=i===null;for(let o of i??[]){let c=(o.charCodeAt(0)&31)<<5|o.charCodeAt(1)&31;this.heads[c]|=o.length===2?4294967295:1<<(o.charCodeAt(2)&31),(this.rows[c]??=[]).push({text:s?o.toLowerCase():o,isAnyCase:s})}}}test(e){if(this.takesEveryText)return!0;let{heads:t}=this,{length:n}=e,s=0;for(let r=0;r<n;r++){let i=e.charCodeAt(r);if(i>127||(t[s]>>>(i&31)&1)!==0&&this.standsAt(s,e,r-2))return!0;s=(s<<5|i&31)&1023}return t[s]===4294967295&&this.standsAt(s,e,n-2)}standsAt(e,t,n){for(let s of this.rows[e]){let r=s.text.length-1;while(r>=0){let i=t.charCodeAt(n+r);if((s.isAnyCase&&i>=65&&i<=90?i+32:i)!==s.text.charCodeAt(r))break;r--}if(r<0)return!0}return!1}}function Jt(e){let t={source:e,at:0},n=Ye(t);return n!==null&&t.at===e.length&&n.every((s)=>s.length>=2)?n:null}function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- Ft (offset 174921863) ---
function Ft(e,t){let n=b(e,/["'`]/g),s=-1,r=e.length;return(i)=>{if(t()!==s)s=t(),r=n(i)<s?e.length:s;return r}}function Vt(e,t){let n=e[t.end-1];if(n===void 0||!Pt.test(n))return t;return(e.slice(t.start,t.end).split(n).length-1)%2===1?{start:t.start,end:t.end-1}:t}function Yt(e){e.sort((n,s)=>n.start-s.start||s.end-n.end);let t=[];for(let n of e){let s=t.at(-1);if(s===void 0||n.start>=s.end)t.push(n);else t[t.length-1]={start:s.start,end:Math.max(s.end,n.end)}}return t}function b(e,t){let n=fe(e,t);return(s)=>n(s)?.index??e.length}function fe(e,t){let n=-1,s=null;return(r)=>{if(n===-1||r<n||s!==null&&r>s.index)t.lastIndex=r,s=t.exec(e),n=r;return s}}function We(e,t){let n=t?"%40":"@",s=new Int32Array(16),r=0,i=0;return(o,c)=>{let a=Math.min(c,e.length)-n.length;while(i<=a){let h=e.indexOf(n,i);if(h===-1){i=e.length;break}if(r===s.length){let A=new Int32Array(r*2);A.set(s),s=A}s[r++]=h,i=h+1}let l=0,u=r;while(l<u){let h=l+u>>>1;if(s[h]<=a)l=h+1;else u=h}let g=l===0?-1:s[l-1];return g>=o?g:-1}}class ge{heads=new Uint32Array(1024);rows=Array(1024);takesEveryText=!1;constructor(e,t){for(let[n,s]of[[e,!1],[t,!0]])for(let r of n){let i=Jt(r);this.takesEveryText||=i===null;for(let o of i??[]){let c=(o.charCodeAt(0)&31)<<5|o.charCodeAt(1)&31;this.heads[c]|=o.length===2?4294967295:1<<(o.charCodeAt(2)&31),(this.rows[c]??=[]).push({text:s?o.toLowerCase():o,isAnyCase:s})}}}test(e){if(this.takesEveryText)return!0;let{heads:t}=this,{length:n}=e,s=0;for(let r=0;r<n;r++){let i=e.charCodeAt(r);if(i>127||(t[s]>>>(i&31)&1)!==0&&this.standsAt(s,e,r-2))return!0;s=(s<<5|i&31)&1023}return t[s]===4294967295&&this.standsAt(s,e,n-2)}standsAt(e,t,n){for(let s of this.rows[e]){let r=s.text.length-1;while(r>=0){let i=t.charCodeAt(n+r);if((s.isAnyCase&&i>=65&&i<=90?i+32:i)!==s.text.charCodeAt(r))break;r--}if(r<0)return!0}return!1}}function Jt(e){let t={source:e,at:0},n=Ye(t);return n!==null&&t.at===e.length&&n.every((s)=>s.length>=2)?n:null}function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- Vt (offset 174921975) ---
function Vt(e,t){let n=e[t.end-1];if(n===void 0||!Pt.test(n))return t;return(e.slice(t.start,t.end).split(n).length-1)%2===1?{start:t.start,end:t.end-1}:t}function Yt(e){e.sort((n,s)=>n.start-s.start||s.end-n.end);let t=[];for(let n of e){let s=t.at(-1);if(s===void 0||n.start>=s.end)t.push(n);else t[t.length-1]={start:s.start,end:Math.max(s.end,n.end)}}return t}function b(e,t){let n=fe(e,t);return(s)=>n(s)?.index??e.length}function fe(e,t){let n=-1,s=null;return(r)=>{if(n===-1||r<n||s!==null&&r>s.index)t.lastIndex=r,s=t.exec(e),n=r;return s}}function We(e,t){let n=t?"%40":"@",s=new Int32Array(16),r=0,i=0;return(o,c)=>{let a=Math.min(c,e.length)-n.length;while(i<=a){let h=e.indexOf(n,i);if(h===-1){i=e.length;break}if(r===s.length){let A=new Int32Array(r*2);A.set(s),s=A}s[r++]=h,i=h+1}let l=0,u=r;while(l<u){let h=l+u>>>1;if(s[h]<=a)l=h+1;else u=h}let g=l===0?-1:s[l-1];return g>=o?g:-1}}class ge{heads=new Uint32Array(1024);rows=Array(1024);takesEveryText=!1;constructor(e,t){for(let[n,s]of[[e,!1],[t,!0]])for(let r of n){let i=Jt(r);this.takesEveryText||=i===null;for(let o of i??[]){let c=(o.charCodeAt(0)&31)<<5|o.charCodeAt(1)&31;this.heads[c]|=o.length===2?4294967295:1<<(o.charCodeAt(2)&31),(this.rows[c]??=[]).push({text:s?o.toLowerCase():o,isAnyCase:s})}}}test(e){if(this.takesEveryText)return!0;let{heads:t}=this,{length:n}=e,s=0;for(let r=0;r<n;r++){let i=e.charCodeAt(r);if(i>127||(t[s]>>>(i&31)&1)!==0&&this.standsAt(s,e,r-2))return!0;s=(s<<5|i&31)&1023}return t[s]===4294967295&&this.standsAt(s,e,n-2)}standsAt(e,t,n){for(let s of this.rows[e]){let r=s.text.length-1;while(r>=0){let i=t.charCodeAt(n+r);if((s.isAnyCase&&i>=65&&i<=90?i+32:i)!==s.text.charCodeAt(r))break;r--}if(r<0)return!0}return!1}}function Jt(e){let t={source:e,at:0},n=Ye(t);return n!==null&&t.at===e.length&&n.every((s)=>s.length>=2)?n:null}function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- Yt (offset 174922130) ---
function Yt(e){e.sort((n,s)=>n.start-s.start||s.end-n.end);let t=[];for(let n of e){let s=t.at(-1);if(s===void 0||n.start>=s.end)t.push(n);else t[t.length-1]={start:s.start,end:Math.max(s.end,n.end)}}return t}function b(e,t){let n=fe(e,t);return(s)=>n(s)?.index??e.length}function fe(e,t){let n=-1,s=null;return(r)=>{if(n===-1||r<n||s!==null&&r>s.index)t.lastIndex=r,s=t.exec(e),n=r;return s}}function We(e,t){let n=t?"%40":"@",s=new Int32Array(16),r=0,i=0;return(o,c)=>{let a=Math.min(c,e.length)-n.length;while(i<=a){let h=e.indexOf(n,i);if(h===-1){i=e.length;break}if(r===s.length){let A=new Int32Array(r*2);A.set(s),s=A}s[r++]=h,i=h+1}let l=0,u=r;while(l<u){let h=l+u>>>1;if(s[h]<=a)l=h+1;else u=h}let g=l===0?-1:s[l-1];return g>=o?g:-1}}class ge{heads=new Uint32Array(1024);rows=Array(1024);takesEveryText=!1;constructor(e,t){for(let[n,s]of[[e,!1],[t,!0]])for(let r of n){let i=Jt(r);this.takesEveryText||=i===null;for(let o of i??[]){let c=(o.charCodeAt(0)&31)<<5|o.charCodeAt(1)&31;this.heads[c]|=o.length===2?4294967295:1<<(o.charCodeAt(2)&31),(this.rows[c]??=[]).push({text:s?o.toLowerCase():o,isAnyCase:s})}}}test(e){if(this.takesEveryText)return!0;let{heads:t}=this,{length:n}=e,s=0;for(let r=0;r<n;r++){let i=e.charCodeAt(r);if(i>127||(t[s]>>>(i&31)&1)!==0&&this.standsAt(s,e,r-2))return!0;s=(s<<5|i&31)&1023}return t[s]===4294967295&&this.standsAt(s,e,n-2)}standsAt(e,t,n){for(let s of this.rows[e]){let r=s.text.length-1;while(r>=0){let i=t.charCodeAt(n+r);if((s.isAnyCase&&i>=65&&i<=90?i+32:i)!==s.text.charCodeAt(r))break;r--}if(r<0)return!0}return!1}}function Jt(e){let t={source:e,at:0},n=Ye(t);return n!==null&&t.at===e.length&&n.every((s)=>s.length>=2)?n:null}function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- b (offset 174922339) ---
function b(e,t){let n=fe(e,t);return(s)=>n(s)?.index??e.length}function fe(e,t){let n=-1,s=null;return(r)=>{if(n===-1||r<n||s!==null&&r>s.index)t.lastIndex=r,s=t.exec(e),n=r;return s}}function We(e,t){let n=t?"%40":"@",s=new Int32Array(16),r=0,i=0;return(o,c)=>{let a=Math.min(c,e.length)-n.length;while(i<=a){let h=e.indexOf(n,i);if(h===-1){i=e.length;break}if(r===s.length){let A=new Int32Array(r*2);A.set(s),s=A}s[r++]=h,i=h+1}let l=0,u=r;while(l<u){let h=l+u>>>1;if(s[h]<=a)l=h+1;else u=h}let g=l===0?-1:s[l-1];return g>=o?g:-1}}class ge{heads=new Uint32Array(1024);rows=Array(1024);takesEveryText=!1;constructor(e,t){for(let[n,s]of[[e,!1],[t,!0]])for(let r of n){let i=Jt(r);this.takesEveryText||=i===null;for(let o of i??[]){let c=(o.charCodeAt(0)&31)<<5|o.charCodeAt(1)&31;this.heads[c]|=o.length===2?4294967295:1<<(o.charCodeAt(2)&31),(this.rows[c]??=[]).push({text:s?o.toLowerCase():o,isAnyCase:s})}}}test(e){if(this.takesEveryText)return!0;let{heads:t}=this,{length:n}=e,s=0;for(let r=0;r<n;r++){let i=e.charCodeAt(r);if(i>127||(t[s]>>>(i&31)&1)!==0&&this.standsAt(s,e,r-2))return!0;s=(s<<5|i&31)&1023}return t[s]===4294967295&&this.standsAt(s,e,n-2)}standsAt(e,t,n){for(let s of this.rows[e]){let r=s.text.length-1;while(r>=0){let i=t.charCodeAt(n+r);if((s.isAnyCase&&i>=65&&i<=90?i+32:i)!==s.text.charCodeAt(r))break;r--}if(r<0)return!0}return!1}}function Jt(e){let t={source:e,at:0},n=Ye(t);return n!==null&&t.at===e.length&&n.every((s)=>s.length>=2)?n:null}function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- fe (offset 174922402) ---
function fe(e,t){let n=-1,s=null;return(r)=>{if(n===-1||r<n||s!==null&&r>s.index)t.lastIndex=r,s=t.exec(e),n=r;return s}}function We(e,t){let n=t?"%40":"@",s=new Int32Array(16),r=0,i=0;return(o,c)=>{let a=Math.min(c,e.length)-n.length;while(i<=a){let h=e.indexOf(n,i);if(h===-1){i=e.length;break}if(r===s.length){let A=new Int32Array(r*2);A.set(s),s=A}s[r++]=h,i=h+1}let l=0,u=r;while(l<u){let h=l+u>>>1;if(s[h]<=a)l=h+1;else u=h}let g=l===0?-1:s[l-1];return g>=o?g:-1}}class ge{heads=new Uint32Array(1024);rows=Array(1024);takesEveryText=!1;constructor(e,t){for(let[n,s]of[[e,!1],[t,!0]])for(let r of n){let i=Jt(r);this.takesEveryText||=i===null;for(let o of i??[]){let c=(o.charCodeAt(0)&31)<<5|o.charCodeAt(1)&31;this.heads[c]|=o.length===2?4294967295:1<<(o.charCodeAt(2)&31),(this.rows[c]??=[]).push({text:s?o.toLowerCase():o,isAnyCase:s})}}}test(e){if(this.takesEveryText)return!0;let{heads:t}=this,{length:n}=e,s=0;for(let r=0;r<n;r++){let i=e.charCodeAt(r);if(i>127||(t[s]>>>(i&31)&1)!==0&&this.standsAt(s,e,r-2))return!0;s=(s<<5|i&31)&1023}return t[s]===4294967295&&this.standsAt(s,e,n-2)}standsAt(e,t,n){for(let s of this.rows[e]){let r=s.text.length-1;while(r>=0){let i=t.charCodeAt(n+r);if((s.isAnyCase&&i>=65&&i<=90?i+32:i)!==s.text.charCodeAt(r))break;r--}if(r<0)return!0}return!1}}function Jt(e){let t={source:e,at:0},n=Ye(t);return n!==null&&t.at===e.length&&n.every((s)=>s.length>=2)?n:null}function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- We (offset 174922523) ---
function We(e,t){let n=t?"%40":"@",s=new Int32Array(16),r=0,i=0;return(o,c)=>{let a=Math.min(c,e.length)-n.length;while(i<=a){let h=e.indexOf(n,i);if(h===-1){i=e.length;break}if(r===s.length){let A=new Int32Array(r*2);A.set(s),s=A}s[r++]=h,i=h+1}let l=0,u=r;while(l<u){let h=l+u>>>1;if(s[h]<=a)l=h+1;else u=h}let g=l===0?-1:s[l-1];return g>=o?g:-1}}class ge{heads=new Uint32Array(1024);rows=Array(1024);takesEveryText=!1;constructor(e,t){for(let[n,s]of[[e,!1],[t,!0]])for(let r of n){let i=Jt(r);this.takesEveryText||=i===null;for(let o of i??[]){let c=(o.charCodeAt(0)&31)<<5|o.charCodeAt(1)&31;this.heads[c]|=o.length===2?4294967295:1<<(o.charCodeAt(2)&31),(this.rows[c]??=[]).push({text:s?o.toLowerCase():o,isAnyCase:s})}}}test(e){if(this.takesEveryText)return!0;let{heads:t}=this,{length:n}=e,s=0;for(let r=0;r<n;r++){let i=e.charCodeAt(r);if(i>127||(t[s]>>>(i&31)&1)!==0&&this.standsAt(s,e,r-2))return!0;s=(s<<5|i&31)&1023}return t[s]===4294967295&&this.standsAt(s,e,n-2)}standsAt(e,t,n){for(let s of this.rows[e]){let r=s.text.length-1;while(r>=0){let i=t.charCodeAt(n+r);if((s.isAnyCase&&i>=65&&i<=90?i+32:i)!==s.text.charCodeAt(r))break;r--}if(r<0)return!0}return!1}}function Jt(e){let t={source:e,at:0},n=Ye(t);return n!==null&&t.at===e.length&&n.every((s)=>s.length>=2)?n:null}function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- Jt (offset 174923698) ---
function Jt(e){let t={source:e,at:0},n=Ye(t);return n!==null&&t.at===e.length&&n.every((s)=>s.length>=2)?n:null}function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- Ye (offset 174923810) ---
function Ye(e){let t=[],n=[""];for(;;){let s=e.source[e.at];if(s===void 0||s===")"||s==="|"){if(t.push(...n),s!=="|")return t;e.at++,n=[""];continue}let r=Xt(e);if(r===null)return null;if(e.source[e.at]==="?")e.at++,r.push("");n=n.flatMap((i)=>r.map((o)=>i+o))}}function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- Xt (offset 174924072) ---
function Xt(e){let{source:t}=e;if(t.startsWith("(?:",e.at)){e.at+=3;let r=Ye(e);return t[e.at++]===")"?r:null}if(t[e.at]==="["){let r=t.indexOf("]",e.at),i=[];for(let o=e.at+1;o<r;o++){let c=t.charCodeAt(o);if(t[o+1]==="-"&&o+2<r)o+=2;for(let a=c;a<=t.charCodeAt(o);a++)i.push(String.fromCharCode(a));if("\\^[".includes(String.fromCharCode(c))||"\\^[".includes(t[o])||t.charCodeAt(o)>127)return null}return e.at=r+1,i.length>0?i:null}let n=e.at;while(n<t.length&&!"\\^$.*+?()[]{}|".includes(t.charAt(n))&&t.charCodeAt(n)<=127)n++;if(t[n]==="?"&&n-e.at>1)n--;if(n>e.at){let r=t.slice(e.at,n);return e.at=n,[r]}let s=t[e.at+1]??"";if(t[e.at]!=="\\"||!"\\^$.*+?()[]{}|/-".includes(s))return null;return e.at+=2,s===""?null:[s]}function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- wO (offset 174924796) ---
function wO(e){let t=e.keys().next();if(!t.done)e.delete(t.value)}function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- UNt (offset 174924862) ---
function UNt(e){let t=e[Symbol.iterator]().next();if(!t.done)return t.value;throw TypeError("Read the oldest entry of an empty collection")}var Q=String.raw`api[_-]?key|secret|token|password|passwd|credential|bearer|authorization|auth[_-]?header|memory[_-]?request[_-]?mac|cookie|session[_-]?(?:id|key)|connection[_-]?string|(?:private|ssh|encryption|signing|access|deploy|master|license)[_-]?key|client[_-]?secret`,Ee="Bearer|Basic",Je={operations:192,code:16605},jt=[176,192],qt=2097152,ut={run:lIo,members:sXe,room:{operations:2187,code:425553},roomForEscapedKeys:{operations:3280,code:638329}},Qt={run:"",members:"",room:{operations:648,code:24907},roomForEscapedKeys:{operations:972,code:37360}},en=new RegExp(`[\\x00-\\x7f\\s\\u0085]${lIs.source}`);class T{build;roomOf;withoutInvisibles;withInvisibles;static thisRun;constructor(e,t=(n)=>n.room){this.build=e;this.roomOf=t}for(e){return en.test(e)?this.withInvisibles??=this.make(ut):this.withoutInvisibles??=this.make(Qt)}make(e){let t=this.roomOf(e);if(t===void 0||typeof Bun>"u"||!("transfer"in ArrayBuffer.prototype)||EMs())return this.build(e);if(T.thisRun?.refusal!==void 0)throw T.thisRun.refusal;let n=this.build(e),s=[],r;try{for(let[i,o,c]of[...jt.map((a)=>[Je.operations,t.operations,a]),[Je.code,t.code,1]])for(let a=i;;a=Math.floor(a*1.5))if(s.push(new ArrayBuffer(Math.min(a,o)*c)),a>=o)break;if(T.thisRun===void 0)s.push(new ArrayBuffer(qt))}catch(i){r=i}for(let i of s)i.transfer(0);if(T.thisRun===void 0)queueMicrotask(()=>{T.thisRun=void 0});if(T.thisRun={refusal:r},r!==void 0)throw r;return n}}function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- dt (offset 174926433) ---
function dt({members:e}){return`[\\s\\u0085${e}]`}var Xe="[^\\s\\u0085,;&}

// --- P (offset 174926935) ---
function P(e){let{run:t,members:n}=e,s=WNt(Q,t),r=dt(e),i=`(?:${WNt(Ee,t)})${n&&`[${n}]*`}[\\s\\u0085]+`,o=`"[^"${ee}]*"|'[^'${ee}]*'|"[^"]*"${je}|'[^']*'${je}|[^\\s-]{0,4}\\[REDACTED\\]['"\`]?|${i}(?:\\[REDACTED\\]|${Xe})|${Xe}`,c=`(?:${s})${nn}`,a=`\\b(?:${WNt(ye,t)})${t}_\\w+`,l=`[^\\s\\u0085,;&}\\])"']{0,64}?(?:${c}|${a})`;return{sensitiveKeyWord:s,authScheme:i,sensitiveAssign:`${c}(?:${t}["'])?${r}*[=:]${Qe}(${o})`,cloudEnvVar:`${a}${r}*[=:]${C}*(${o})`,sensitiveAssignEscaped:`${c}${t}\\\\+["']${r}*[=:]${Qe}(${tn}|${i}${qe}|${qe}|\\\\+["'][^\\s\\u0085,;&})"'\\\\]*)`,nextKey:`(?:${i})?(?:[{[(]{0,8}(?:"${l}"|'${l}')|${l})${r}*[=:]`,nextKeyOrEscaped:`(?:${i})?(?:[{[(]{0,8}(?:"${l}"|'${l}'|\\\\+"${l}\\\\+"|\\\\+'${l}\\\\+')|${l})${r}*[=:]`,urlKeyRules:[{word:`(?:${s})`,tail:"[\\w.-]",separator:`["']?${C}*[=:]${C}*`,value:o},{word:`\\b(?:${ye})_\\w`,tail:"\\w",separator:`${C}*[=:]${C}*`,value:o},{word:`\\b(?:${Ee})`,tail:"",separator:`${C}+`,value:"[A-Za-z0-9+/=._~-]{20,}"}]}}var ft=/\\["']/,gt="\\][^\\s\"'>}

// --- c (offset 174962007) ---
function c(){if(u)clearTimeout(u),u=null}function b(y){try{e(y)}catch{}}function g(){if(f)b(f),f=null;if(a.length===0)return;b(a),a=[],l=0,c()}function p(){if(!u)u=setTimeout(g,r)}function F(){if(f){f.push(...a),a=[],l=0,c();return}let y=a;a=[],l=0,c(),f=y,setImmediate(()=>{let m=f;if(f=null,m)b(m)})}return{write(y){if(o){b([y]);return}if(a.push(y),l+=n(y),p(),a.length>=i||l>=s)F()},flush:g,dispose(){g()}}}

// --- b (offset 174962048) ---
function b(y){try{e(y)}catch{}}function g(){if(f)b(f),f=null;if(a.length===0)return;b(a),a=[],l=0,c()}function p(){if(!u)u=setTimeout(g,r)}function F(){if(f){f.push(...a),a=[],l=0,c();return}let y=a;a=[],l=0,c(),f=y,setImmediate(()=>{let m=f;if(f=null,m)b(m)})}return{write(y){if(o){b([y]);return}if(a.push(y),l+=n(y),p(),a.length>=i||l>=s)F()},flush:g,dispose(){g()}}}

// --- g (offset 174962079) ---
function g(){if(f)b(f),f=null;if(a.length===0)return;b(a),a=[],l=0,c()}function p(){if(!u)u=setTimeout(g,r)}function F(){if(f){f.push(...a),a=[],l=0,c();return}let y=a;a=[],l=0,c(),f=y,setImmediate(()=>{let m=f;if(f=null,m)b(m)})}return{write(y){if(o){b([y]);return}if(a.push(y),l+=n(y),p(),a.length>=i||l>=s)F()},flush:g,dispose(){g()}}}

// --- p (offset 174962150) ---
function p(){if(!u)u=setTimeout(g,r)}function F(){if(f){f.push(...a),a=[],l=0,c();return}let y=a;a=[],l=0,c(),f=y,setImmediate(()=>{let m=f;if(f=null,m)b(m)})}return{write(y){if(o){b([y]);return}if(a.push(y),l+=n(y),p(),a.length>=i||l>=s)F()},flush:g,dispose(){g()}}}

// --- F (offset 174962187) ---
function F(){if(f){f.push(...a),a=[],l=0,c();return}let y=a;a=[],l=0,c(),f=y,setImmediate(()=>{let m=f;if(f=null,m)b(m)})}return{write(y){if(o){b([y]);return}if(a.push(y),l+=n(y),p(),a.length>=i||l>=s)F()},flush:g,dispose(){g()}}}

// --- l (offset 175273312) ---
function l(e,t){let s=Array(t);for(let i=1;i<e.length;i++)s[i]=e[i];return s}function AG(e,t,s=100){let i=new Bl({max:s}),n=(...r)=>{let h=t(...r),o=i.get(h);if(o!==void 0)return o;let u=e(...r);return i.set(h,u),u};return n.cache={clear:()=>i.clear(),size:()=>i.size,delete:(r)=>i.delete(r),get:(r)=>i.peek(r),has:(r)=>i.has(r),set:(r,h)=>void i.set(r,h)},n}
export{Bl,AG};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{AG}from"/$bunfs/root/chunk-jeaz7cga.js";import{fpe,$Nt,TIe,sIo}from"/$bunfs/root/chunk-4xg7wryp.js";var Dwl=new Set(["http","https","ws","wss","ftp"]);function RKe(t){t=t.replace(/^[\x00-\x20]+/,"").replace(/[\t\n\r]/g,"");let n=t.indexOf("://");if(n===-1)return!1;let e=t.slice(n+3),r=t.slice(0,n).toLowerCase();if(Dwl.has(r)){let s=e.match(/^[/\\]+/)?.[0]??"";if(s.includes("\\"))return!0;e=e.slice(s.length)}let i=e.search(/[/?#]/);return(i===-1?e:e.slice(0,i)).includes("\\")}var Er="github.com",Lwl=[`git@${Er}:`,`ssh://git@${Er}/`],H=[`https://${Er}`,`https://${Er}/`,Er],x=`users.noreply.${Er}`,u="https://api.github.com",l=/[:/\\?#@\s]/,spe=/^(?!\.{1,2}$)[a-z0-9.-]+$/,sTe=/^(?!\.{1,2}$)[a-zA-Z0-9._-]+$/;function z$(t){let n=a(t.replace(/[\t\n\r]/g,"").toLowerCase());if(n===""||l.test(n))return n;try{let e=new URL(`https://${n}`);if(e.username!==""||e.password!==""||e.port!==""||e.pathname!=="/"||e.search!==""||e.hash!=="")return n;return a(e.hostname)}catch{return n}}var Qwt=AG(function(n){let e=z$(n);while(e.startsWith("www."))e=e.slice(4);return e},(t)=>t,50);function FOo(t,n){return Qwt(t)===n}function ks(t){return FOo(t,Er)}function Sye(t,n){if(!t||!n)return!1;let e=z$(t);return e!==""&&e===z$(n)}function O5(t){return ks(t)?u:`https://${t}/api/v3`}function uOs(t){return ks(t)?`${u}/graphql`:`https://${t}/api/graphql`}function c(t){return/[%\x00-\x1f\x7f-\u{10FFFF}]/u.test(t)}function wye(t){if(fpe(t))return!0;if(t.includes("://")){if(RKe(t))return!0;try{let i=new URL(t);if(i.protocol==="http:"||i.protocol==="https:")return!1;return c(i.hostname)}catch{return!0}}let n=t.indexOf(":"),e=t.indexOf("@");if(n>=0&&e>n)return!0;let r=t.match(/^(?:[^@]+@)?([^:]+):/)?.[1];return r?c(r):!1}function a(t){let n=t.length;while(n>0&&t[n-1]===".")n--;return t.slice(0,n)}function $9t(t){let n=z$(t);return ks(n)?Er:n}function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- AG (offset 175273389) ---
function AG(e,t,s=100){let i=new Bl({max:s}),n=(...r)=>{let h=t(...r),o=i.get(h);if(o!==void 0)return o;let u=e(...r);return i.set(h,u),u};return n.cache={clear:()=>i.clear(),size:()=>i.size,delete:(r)=>i.delete(r),get:(r)=>i.peek(r),has:(r)=>i.has(r),set:(r,h)=>void i.set(r,h)},n}
export{Bl,AG};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{AG}from"/$bunfs/root/chunk-jeaz7cga.js";import{fpe,$Nt,TIe,sIo}from"/$bunfs/root/chunk-4xg7wryp.js";var Dwl=new Set(["http","https","ws","wss","ftp"]);function RKe(t){t=t.replace(/^[\x00-\x20]+/,"").replace(/[\t\n\r]/g,"");let n=t.indexOf("://");if(n===-1)return!1;let e=t.slice(n+3),r=t.slice(0,n).toLowerCase();if(Dwl.has(r)){let s=e.match(/^[/\\]+/)?.[0]??"";if(s.includes("\\"))return!0;e=e.slice(s.length)}let i=e.search(/[/?#]/);return(i===-1?e:e.slice(0,i)).includes("\\")}var Er="github.com",Lwl=[`git@${Er}:`,`ssh://git@${Er}/`],H=[`https://${Er}`,`https://${Er}/`,Er],x=`users.noreply.${Er}`,u="https://api.github.com",l=/[:/\\?#@\s]/,spe=/^(?!\.{1,2}$)[a-z0-9.-]+$/,sTe=/^(?!\.{1,2}$)[a-zA-Z0-9._-]+$/;function z$(t){let n=a(t.replace(/[\t\n\r]/g,"").toLowerCase());if(n===""||l.test(n))return n;try{let e=new URL(`https://${n}`);if(e.username!==""||e.password!==""||e.port!==""||e.pathname!=="/"||e.search!==""||e.hash!=="")return n;return a(e.hostname)}catch{return n}}var Qwt=AG(function(n){let e=z$(n);while(e.startsWith("www."))e=e.slice(4);return e},(t)=>t,50);function FOo(t,n){return Qwt(t)===n}function ks(t){return FOo(t,Er)}function Sye(t,n){if(!t||!n)return!1;let e=z$(t);return e!==""&&e===z$(n)}function O5(t){return ks(t)?u:`https://${t}/api/v3`}function uOs(t){return ks(t)?`${u}/graphql`:`https://${t}/api/graphql`}function c(t){return/[%\x00-\x1f\x7f-\u{10FFFF}]/u.test(t)}function wye(t){if(fpe(t))return!0;if(t.includes("://")){if(RKe(t))return!0;try{let i=new URL(t);if(i.protocol==="http:"||i.protocol==="https:")return!1;return c(i.hostname)}catch{return!0}}let n=t.indexOf(":"),e=t.indexOf("@");if(n>=0&&e>n)return!0;let r=t.match(/^(?:[^@]+@)?([^:]+):/)?.[1];return r?c(r):!1}function a(t){let n=t.length;while(n>0&&t[n-1]===".")n--;return t.slice(0,n)}function $9t(t){let n=z$(t);return ks(n)?Er:n}function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- RKe (offset 175274036) ---
function RKe(t){t=t.replace(/^[\x00-\x20]+/,"").replace(/[\t\n\r]/g,"");let n=t.indexOf("://");if(n===-1)return!1;let e=t.slice(n+3),r=t.slice(0,n).toLowerCase();if(Dwl.has(r)){let s=e.match(/^[/\\]+/)?.[0]??"";if(s.includes("\\"))return!0;e=e.slice(s.length)}let i=e.search(/[/?#]/);return(i===-1?e:e.slice(0,i)).includes("\\")}var Er="github.com",Lwl=[`git@${Er}:`,`ssh://git@${Er}/`],H=[`https://${Er}`,`https://${Er}/`,Er],x=`users.noreply.${Er}`,u="https://api.github.com",l=/[:/\\?#@\s]/,spe=/^(?!\.{1,2}$)[a-z0-9.-]+$/,sTe=/^(?!\.{1,2}$)[a-zA-Z0-9._-]+$/;function z$(t){let n=a(t.replace(/[\t\n\r]/g,"").toLowerCase());if(n===""||l.test(n))return n;try{let e=new URL(`https://${n}`);if(e.username!==""||e.password!==""||e.port!==""||e.pathname!=="/"||e.search!==""||e.hash!=="")return n;return a(e.hostname)}catch{return n}}var Qwt=AG(function(n){let e=z$(n);while(e.startsWith("www."))e=e.slice(4);return e},(t)=>t,50);function FOo(t,n){return Qwt(t)===n}function ks(t){return FOo(t,Er)}function Sye(t,n){if(!t||!n)return!1;let e=z$(t);return e!==""&&e===z$(n)}function O5(t){return ks(t)?u:`https://${t}/api/v3`}function uOs(t){return ks(t)?`${u}/graphql`:`https://${t}/api/graphql`}function c(t){return/[%\x00-\x1f\x7f-\u{10FFFF}]/u.test(t)}function wye(t){if(fpe(t))return!0;if(t.includes("://")){if(RKe(t))return!0;try{let i=new URL(t);if(i.protocol==="http:"||i.protocol==="https:")return!1;return c(i.hostname)}catch{return!0}}let n=t.indexOf(":"),e=t.indexOf("@");if(n>=0&&e>n)return!0;let r=t.match(/^(?:[^@]+@)?([^:]+):/)?.[1];return r?c(r):!1}function a(t){let n=t.length;while(n>0&&t[n-1]===".")n--;return t.slice(0,n)}function $9t(t){let n=z$(t);return ks(n)?Er:n}function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- FOo (offset 175274963) ---
function FOo(t,n){return Qwt(t)===n}function ks(t){return FOo(t,Er)}function Sye(t,n){if(!t||!n)return!1;let e=z$(t);return e!==""&&e===z$(n)}function O5(t){return ks(t)?u:`https://${t}/api/v3`}function uOs(t){return ks(t)?`${u}/graphql`:`https://${t}/api/graphql`}function c(t){return/[%\x00-\x1f\x7f-\u{10FFFF}]/u.test(t)}function wye(t){if(fpe(t))return!0;if(t.includes("://")){if(RKe(t))return!0;try{let i=new URL(t);if(i.protocol==="http:"||i.protocol==="https:")return!1;return c(i.hostname)}catch{return!0}}let n=t.indexOf(":"),e=t.indexOf("@");if(n>=0&&e>n)return!0;let r=t.match(/^(?:[^@]+@)?([^:]+):/)?.[1];return r?c(r):!1}function a(t){let n=t.length;while(n>0&&t[n-1]===".")n--;return t.slice(0,n)}function $9t(t){let n=z$(t);return ks(n)?Er:n}function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- ks (offset 175274999) ---
function ks(t){return FOo(t,Er)}function Sye(t,n){if(!t||!n)return!1;let e=z$(t);return e!==""&&e===z$(n)}function O5(t){return ks(t)?u:`https://${t}/api/v3`}function uOs(t){return ks(t)?`${u}/graphql`:`https://${t}/api/graphql`}function c(t){return/[%\x00-\x1f\x7f-\u{10FFFF}]/u.test(t)}function wye(t){if(fpe(t))return!0;if(t.includes("://")){if(RKe(t))return!0;try{let i=new URL(t);if(i.protocol==="http:"||i.protocol==="https:")return!1;return c(i.hostname)}catch{return!0}}let n=t.indexOf(":"),e=t.indexOf("@");if(n>=0&&e>n)return!0;let r=t.match(/^(?:[^@]+@)?([^:]+):/)?.[1];return r?c(r):!1}function a(t){let n=t.length;while(n>0&&t[n-1]===".")n--;return t.slice(0,n)}function $9t(t){let n=z$(t);return ks(n)?Er:n}function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- Sye (offset 175275031) ---
function Sye(t,n){if(!t||!n)return!1;let e=z$(t);return e!==""&&e===z$(n)}function O5(t){return ks(t)?u:`https://${t}/api/v3`}function uOs(t){return ks(t)?`${u}/graphql`:`https://${t}/api/graphql`}function c(t){return/[%\x00-\x1f\x7f-\u{10FFFF}]/u.test(t)}function wye(t){if(fpe(t))return!0;if(t.includes("://")){if(RKe(t))return!0;try{let i=new URL(t);if(i.protocol==="http:"||i.protocol==="https:")return!1;return c(i.hostname)}catch{return!0}}let n=t.indexOf(":"),e=t.indexOf("@");if(n>=0&&e>n)return!0;let r=t.match(/^(?:[^@]+@)?([^:]+):/)?.[1];return r?c(r):!1}function a(t){let n=t.length;while(n>0&&t[n-1]===".")n--;return t.slice(0,n)}function $9t(t){let n=z$(t);return ks(n)?Er:n}function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- O5 (offset 175275105) ---
function O5(t){return ks(t)?u:`https://${t}/api/v3`}function uOs(t){return ks(t)?`${u}/graphql`:`https://${t}/api/graphql`}function c(t){return/[%\x00-\x1f\x7f-\u{10FFFF}]/u.test(t)}function wye(t){if(fpe(t))return!0;if(t.includes("://")){if(RKe(t))return!0;try{let i=new URL(t);if(i.protocol==="http:"||i.protocol==="https:")return!1;return c(i.hostname)}catch{return!0}}let n=t.indexOf(":"),e=t.indexOf("@");if(n>=0&&e>n)return!0;let r=t.match(/^(?:[^@]+@)?([^:]+):/)?.[1];return r?c(r):!1}function a(t){let n=t.length;while(n>0&&t[n-1]===".")n--;return t.slice(0,n)}function $9t(t){let n=z$(t);return ks(n)?Er:n}function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- uOs (offset 175275157) ---
function uOs(t){return ks(t)?`${u}/graphql`:`https://${t}/api/graphql`}function c(t){return/[%\x00-\x1f\x7f-\u{10FFFF}]/u.test(t)}function wye(t){if(fpe(t))return!0;if(t.includes("://")){if(RKe(t))return!0;try{let i=new URL(t);if(i.protocol==="http:"||i.protocol==="https:")return!1;return c(i.hostname)}catch{return!0}}let n=t.indexOf(":"),e=t.indexOf("@");if(n>=0&&e>n)return!0;let r=t.match(/^(?:[^@]+@)?([^:]+):/)?.[1];return r?c(r):!1}function a(t){let n=t.length;while(n>0&&t[n-1]===".")n--;return t.slice(0,n)}function $9t(t){let n=z$(t);return ks(n)?Er:n}function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- c (offset 175275228) ---
function c(t){return/[%\x00-\x1f\x7f-\u{10FFFF}]/u.test(t)}function wye(t){if(fpe(t))return!0;if(t.includes("://")){if(RKe(t))return!0;try{let i=new URL(t);if(i.protocol==="http:"||i.protocol==="https:")return!1;return c(i.hostname)}catch{return!0}}let n=t.indexOf(":"),e=t.indexOf("@");if(n>=0&&e>n)return!0;let r=t.match(/^(?:[^@]+@)?([^:]+):/)?.[1];return r?c(r):!1}function a(t){let n=t.length;while(n>0&&t[n-1]===".")n--;return t.slice(0,n)}function $9t(t){let n=z$(t);return ks(n)?Er:n}function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- wye (offset 175275287) ---
function wye(t){if(fpe(t))return!0;if(t.includes("://")){if(RKe(t))return!0;try{let i=new URL(t);if(i.protocol==="http:"||i.protocol==="https:")return!1;return c(i.hostname)}catch{return!0}}let n=t.indexOf(":"),e=t.indexOf("@");if(n>=0&&e>n)return!0;let r=t.match(/^(?:[^@]+@)?([^:]+):/)?.[1];return r?c(r):!1}function a(t){let n=t.length;while(n>0&&t[n-1]===".")n--;return t.slice(0,n)}function $9t(t){let n=z$(t);return ks(n)?Er:n}function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- a (offset 175275597) ---
function a(t){let n=t.length;while(n>0&&t[n-1]===".")n--;return t.slice(0,n)}function $9t(t){let n=z$(t);return ks(n)?Er:n}function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- Ybr (offset 175275720) ---
function Ybr(t){let n=sIo(t);return n.includes("\\")||/%[0-9A-Fa-f]{2}/.test(n)||n.split(/[/?#]/).some((e)=>e==="."||e==="..")}function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- Hwl (offset 175275847) ---
function Hwl(t){let n=t.trimStart(),e=/^([A-Za-z][A-Za-z0-9+.-]*):\/\//.exec(n);if(e===null||/^https?$/i.test(e[1]??""))return $Nt(n);return $Nt(e[0]+sIo(n.slice(e[0].length)))}function q$e(t){if(t.includes("%00")||t.includes("\x00"))return!0;if(RKe(t))return!0;let n=[TIe(t)?.host,TIe(t,{asRewritten:!0})?.host];if(t.includes("://"))n.push($Nt(t.trimStart())?.hostname||void 0,Hwl(t)?.hostname||void 0);let e=n.map((r)=>r===void 0?null:$9t(r));return e.some((r)=>r!==e[0])}function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- Abn (offset 175276321) ---
function Abn(t){return t.replace(/:\d+$/,"")}var p="gitlab.com",o="bitbucket.org",fOs={github:Er,gitlab:p,bitbucket:o},Nwl="ssh.bitbucket.org",g=new Map([["ssh.github.com","github"],["altssh.gitlab.com","gitlab"],["altssh.bitbucket.org","bitbucket"],[Nwl,"bitbucket"]]);function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- IA (offset 175276591) ---
function IA(t){if(t=Abn(t),ks(t))return"github";let n=Qwt(t),e=g.get(n);if(e)return e;if(n===p)return"gitlab";if(n===o)return"bitbucket";return"other"}function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- ipe (offset 175276742) ---
function ipe(t){return t===Abn(t)&&IA(t)==="bitbucket"?o:t}function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- joe (offset 175276801) ---
function joe(t){let n=t.trim();if(RKe(n)||fpe(n)||q$e(n))return null;if(n.includes("://"))try{return new URL(n).hostname||null}catch{return null}return/^(?:[^@:/]+@)?([^:/]+):/.exec(n)?.[1]??null}function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- Xbr (offset 175276997) ---
function Xbr(t){let n=/^([^@:/[\]]+)@([^@:/[\]]+):(.*)$/s.exec(t);return n?.[1]!==void 0&&n[2]!==void 0&&n[3]!==void 0&&!fpe(t)?{user:n[1],host:n[2],path:n[3]}:null}
export{Dwl,RKe,Er,Lwl,spe,sTe,z$,Qwt,FOo,ks,Sye,O5,uOs,wye,$9t,Ybr,Hwl,q$e,Abn,fOs,Nwl,IA,ipe,joe,Xbr};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var f=/^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,p=/^[0-9a-f]{1,4}$/i,g=/%[0-9a-z.:-]+$/i;function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- pee (offset 175277545) ---
function pee(e){if(!e.includes(":")){let s=e.split(".");return s.length===4&&s.every((l)=>f.test(l))?s.map(Number):void 0}let n=e.replace(g,""),t=n.lastIndexOf(":")+1,i=pee(n.slice(t)),r=(i?n.slice(0,t)+"0:0":n).split("::").map((s)=>s?s.split(":"):[]),[a=[],c]=r,o=8-r.flat().length;if(r.length>2||(c?o<1:o!==0)||!r.flat().every((s)=>p.test(s)))return;let d=[...a,...Array(o).fill("0"),...c??[]].flatMap((s)=>[parseInt(s,16)>>8,parseInt(s,16)&255]);return i?[...d.slice(0,12),...i]:d}function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- u (offset 175278029) ---
function u(e){return e.length===16&&e.slice(0,12).every((n,t)=>n===(t<10?0:255))}function G$e(e,n){let t=pee(e.replace(/^([^%:]*:[^%]*)%.*$|%$/s,"$1")),i=t&&u(t)?t.slice(12):t,[,r="",a]=/^([^%/]*)%?\/(\d+)$/.exec(n)??[],c=pee(r),o=Number(a);return c!==void 0&&c.length===i?.length&&o<=c.length*8&&c.every((d,s)=>{let l=Math.min(8,Math.max(0,(s+1)*8-o));return d>>l===(i[s]??0)>>l})}function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- pbn (offset 175278411) ---
function pbn(e){let n=pee(e);return n&&u(n)?n.slice(12).join("."):void 0}function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- uJ (offset 175278484) ---
function uJ(e){let n=pee(e)??[],t=u(n)?n.slice(12):n,[i,r=0]=t;if(t.length===16){if(i===252||i===253)return"unique_local";if(i===254&&r>=128&&r<=191)return"link_local";if(t.slice(0,15).some((a)=>a!==0))return;return t[15]===0?"unspecified":t[15]===1?"loopback":void 0}switch(i){case 0:return"this_network";case 10:return"private";case 100:return r>=64&&r<=127?"carrier_nat":void 0;case 127:return"loopback";case 169:return r===254?"link_local":void 0;case 172:return r>=16&&r<=31?"private":void 0;case 192:return r===168?"private":void 0;default:return}}var b=new Set(["localhost","127.0.0.1","::1","[::1]"]);function U$(e){return b.has(e)}function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- tS (offset 175279124) ---
function tS(e){return U$(e)||e.startsWith("127.")&&pee(e)!==void 0}
export{pee,G$e,pbn,uJ,U$,tS};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
import{pee}from"/$bunfs/root/chunk-bx7c6y7n.js";import{isIPv4 as m,isIPv6 as l}from"net";var g=new Set(["metadata.google.internal","metadata.goog","metadata","instance-data","instance-data.ec2.internal","ip6-localhost","ip6-loopback","localhost.localdomain","localhost4","localhost4.localdomain4","localhost6","localhost6.localdomain6"]),c=new Set(["100.100.100.200","168.63.129.16","192.0.0.192"]),p=new Set(["fd00:ec2::254","fd00:ec2::23","fd20:ce::254","fd00:c1::a9fe:a9fe","fd00:a9fe:a9fe::1"].map((e)=>String(pee(e))));function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- d (offset 175279937) ---
function d(e,n,r,t){return e===127||e===169&&n===254||e===0}function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- u (offset 175279997) ---
function u(e){return f(e)&&e[4]===0&&e[5]===1}function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- f (offset 175280043) ---
function f(e){return e[0]===0&&e[1]===100&&e[2]===255&&e[3]===155}function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- Mbr (offset 175280109) ---
function Mbr(e){if(!l(e))return!1;let n=pee(e);if(n===void 0)return!1;let t=n.slice(0,10).every((o)=>o===0)&&n[10]===255&&n[11]===255,i=f(n)&&n.slice(4,12).every((o)=>o===0);return t||i||u(n)}function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- h (offset 175280301) ---
function h(e){let n=[];if(e[0]===32&&e[1]===2)n.push(e.slice(2,6));let r=e.slice(0,10).every((s)=>s===0),t=r&&e[10]===255&&e[11]===255,i=r&&e[10]===0&&e[11]===0,o=f(e)&&e.slice(4,12).every((s)=>s===0),a=(e[8]===0||e[8]===2)&&e[9]===0&&e[10]===94&&e[11]===254;if(t||i||o||a)n.push(e.slice(12,16));return n}function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- Dbr (offset 175280606) ---
function Dbr(e){let n=l(e)?pee(e):void 0;if(n===void 0)return;let r=n.slice(0,15).every((t)=>t===0)&&(n[15]??0)<=1;return{isLocalUseNat64:u(n),isUnspecifiedOrLoopback:r,addresses:r?[]:h(n).map((t)=>t.join("."))}}function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- ycc (offset 175280818) ---
function ycc(e){return c.has(e)}function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- vG (offset 175280850) ---
function vG(e){let n=e.toLowerCase().replace(/^\[|\]$/g,"");if(n.endsWith("."))n=n.slice(0,-1);if(n===""||n==="localhost"||n.endsWith(".localhost"))return!0;if(g.has(n))return!0;if(n.startsWith("instance-data.")&&n.endsWith(".compute.internal"))return!0;if(m(n)){if(c.has(n))return!0;let[t=0,i=0,o=0,a=0]=n.split(".").map(Number);return d(t,i,o,a)}if(!l(n))return!1;let r=pee(n);if(r===void 0)return!0;if(u(r))return!0;if(r.every((t)=>t===0))return!0;if(r.slice(0,15).every((t)=>t===0)&&r[15]===1)return!0;if(p.has(String(r)))return!0;if(r[0]===254&&(r[1]??0)>=128&&(r[1]??0)<=191)return!0;return h(r).some((t)=>{let[i=0,o=0,a=0,s=0]=t;return d(i,o,a,s)||c.has(`${i}.${o}.${a}.${s}`)})}function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- epe (offset 175281536) ---
function epe(e){if(e.href)return e.href;let n=e.host??(e.hostname&&(e.hostname.includes(":")&&!e.hostname.startsWith("[")?`[${e.hostname}]`:e.hostname)+(e.port?`:${e.port}`:""));return e.protocol&&n?`${e.protocol}//${n}`:""}function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- P8 (offset 175281760) ---
function P8(e,n){try{let r=new URL(e).origin,t=new URL(n).origin;return r!=="null"&&r===t}catch{return!1}}
export{Mbr,Dbr,ycc,vG,epe,P8};
 // @bun @bytecode
// (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.1.337
var g9t=String.raw`\$\{([A-Za-z_][A-Za-z0-9_]*)(?::-[^}]*)?\}

// --- Gxs (offset 175282152) ---
function Gxs(n){return n.lastIndexOf("}")+1}

// --- u (offset 175338336) ---
function u(d,p){let l=S(d,s);if(o){let f=ubn(d,o.isKeySegment);if(f!==void 0){try{let g=await o.backend.stat(o.transcriptKey(f,e));if(g.ok){let m=g.value.storedBytes??g.value.size;if(m>0)return{filePath:l,projectPath:p,fileSize:m}}}catch{}return}}try{let f=await Te(l);if(f.size>0)return{filePath:l,projectPath:p,fileSize:f.size}}catch{}return}if(n){let d=await jT(n,ccc(t,r)),p=new Set;for(let l of q$i(n,d))for(let f of await U$e(l,c,i)){let g=f;if(p.has(g))continue;p.add(g);let m=await u(f,l);if(m)yield m}for(let{worktreePath:l,projectDir:f}of await ae(d,c,i)){let g=await u(f,l);if(g)yield g}return}if(o){let d=new Map;try{if((await su((f)=>o.backend.listEntries({namespace:"transcript"},f!==void 0?{cursor:f}:void 0),(f)=>{for(let g of f){let m=Nwt(g,o.isKeySegment);if(m===void 0)continue;let h=g.kind==="scope"&&g.mtimeMs!==void 0?g.mtimeMs:Number.NEGATIVE_INFINITY,y=d.get(m);if(y===void 0)d.set(m,{projectKey:m,mtimeMs:h});else if(h>y.mtimeMs)y.mtimeMs=h}})).status==="error")return}catch{return}let p=[...d.values()];p.sort((l,f)=>l.mtimeMs!==f.mtimeMs?f.mtimeMs-l.mtimeMs:l.projectKey<f.projectKey?-1:l.projectKey>f.projectKey?1:0);for(let{projectKey:l}of p){let f=await u(S(i,l),void 0);if(f)yield f}return}let a;try{a=await P(i)}catch{return}for(let d of a){let p=await u(S(i,d),void 0);if(p)yield p}}

// --- o (offset 176152450) ---
function o(n){let s=e.get(D6n(n)),i=s??{own:0,clients:new Map};if(s===void 0){e.set(D6n(n),i);for(let p of e.keys()){if(e.size<=_n)break;e.delete(p)}}return i}function r(n,s,i){if(i<s)t.emit(n)}return{clientRows:(n)=>e.get(D6n(n))?.clients.get(it(n))??1,clientsOf:(n)=>[...e.get(D6n(n))?.clients??[]],holdClients:(n,s)=>{o(n).clients=new Map(s)},recordOwn:(n,s)=>{let i=o(n),p=i.own;i.own=s,r(n,p,s)},fits:(n,s,i)=>{let p=o(n),a=it(n),f=p.own+s;for(let[u,m]of p.clients)f+=u===a?0:m;return f<=i},recordClient:(n,s)=>{let{clients:i}=o(n),p=it(n),a=i.get(p)??0;i.set(p,s),r(n,a,s)},dropClient:(n)=>{if(e.get(D6n(n))?.clients.delete(it(n))===!0)t.emit(n)},onFreed:t.subscribe,clear:()=>{e.clear()}}}

// --- r (offset 176152609) ---
function r(n,s,i){if(i<s)t.emit(n)}return{clientRows:(n)=>e.get(D6n(n))?.clients.get(it(n))??1,clientsOf:(n)=>[...e.get(D6n(n))?.clients??[]],holdClients:(n,s)=>{o(n).clients=new Map(s)},recordOwn:(n,s)=>{let i=o(n),p=i.own;i.own=s,r(n,p,s)},fits:(n,s,i)=>{let p=o(n),a=it(n),f=p.own+s;for(let[u,m]of p.clients)f+=u===a?0:m;return f<=i},recordClient:(n,s)=>{let{clients:i}=o(n),p=it(n),a=i.get(p)??0;i.set(p,s),r(n,a,s)},dropClient:(n)=>{if(e.get(D6n(n))?.clients.delete(it(n))===!0)t.emit(n)},onFreed:t.subscribe,clear:()=>{e.clear()}}}

// --- code (offset 176165728) ---
function code(props, children) {
    const { source } = props ?? {}
    if (typeof source !== 'string') {
      throw new Error('JSX element <Code> needs source, a string (the code)')
    }
    if (children.length > 0) {
      throw new Error('JSX element <Code> is a leaf: it takes no children')
    }
    const codeProps = { source }
    for (const name of ['language', 'path', 'startLine', 'format', 'wrap']) {
      if (props[name] !== undefined) codeProps[name] = props[name]
    }
    return { type: 'Code', props: codeProps }
  }
  function markdown(props, children) {
    const { key, text, dimColor, onLinkPress, pressableLinks } = props ?? {}
    if (typeof text !== 'string') {
      throw new Error(
        'JSX element <Markdown> needs text, a string (the markdown)',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error('JSX element <Markdown> key is a non-empty string')
    }
    const named =
      key === undefined ? '<Markdown>' : '<Markdown key="' + key + '">'
    if (children.length > 0) {
      throw new Error(
        'JSX element ' + named + ' is a leaf: it takes no children (the ' +
          'markdown is its text prop)',
      )
    }
    if (dimColor !== undefined && typeof dimColor !== 'boolean') {
      throw new Error(
        'JSX element ' + named + ' dimColor is a boolean or absent',
      )
    }
    if (onLinkPress !== undefined && typeof onLinkPress !== 'function') {
      throw new Error(
        'JSX element ' + named + ' onLinkPress is a function or absent',
      )
    }
    if (onLinkPress !== undefined && key === undefined) {
      throw new Error(
        'JSX element <Markdown> with onLinkPress needs a key: its address, ' +
          'what e.element carries at ui.press',
      )
    }
    if (pressableLinks !== undefined && onLinkPress === undefined) {
      throw new Error(
        'JSX element ' + named + ' pressableLinks names the links ' +
          'onLinkPress answers; without onLinkPress no link is pressable',
      )
    }
    const isLinkList =
      pressableLinks === undefined ||
      (Array.isArray(pressableLinks) &&
        pressableLinks.every(href => typeof href === 'string' && href !== ''))
    if (!isLinkList) {
      throw new Error(
        'JSX element ' + named + ' pressableLinks is a list of hrefs ' +
          '(non-empty strings) or absent',
      )
    }
    const markdownProps = { text }
    if (key !== undefined) markdownProps.key = key
    if (dimColor !== undefined) markdownProps.dimColor = dimColor
    if (pressableLinks !== undefined) {
      markdownProps.pressableLinks = [...pressableLinks]
    }
    if (onLinkPress === undefined) {
      return { type: 'Markdown', props: markdownProps }
    }
    return {
      type: 'Markdown',
      props: markdownProps,
      press: { plugin: '', handle: ++pressCounter },
      onEvent: e => onLinkPress(e.link, e),
    }
  }
  function client(props, children) {
    const { module, key, props: data, width, height, flexGrow } = props ?? {}
    if (typeof module !== 'string' || module === '') {
      throw new Error(
        'JSX element <Client> needs module, a string literal: the path of ' +
          'the surface module that draws it, relative to this file ' +
          '("./board.tsx")',
      )
    }
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Client module="' + module + '"> needs a key: its ' +
          'address, what e.element carries at ui.message',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Client key="' + key + '"> is a leaf: it takes no ' +
          'children (the surface module draws its inside)',
      )
    }
    const clientProps = { key, module }
    if (data !== undefined) clientProps.props = data
    if (width !== undefined) clientProps.width = width
    if (height !== undefined) clientProps.height = height
    if (flexGrow !== undefined) clientProps.flexGrow = flexGrow
    if (autoFocusOf('Client', key, props)) clientProps.autoFocus = true
    return { type: 'Client', props: clientProps, client: { plugin: '' } }
  }
  function raster(props, children) {
    const { key, columns, rows, cells } = props ?? {}
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Raster> needs a key: its address, what $.ui.blit ' +
          'names to repaint it',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs columns and rows, ' +
          'whole numbers of terminal cells',
      )
    }
    if (typeof cells !== 'string') {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs cells, the base64 ' +
          'of columns * rows 12-byte cells (RasterProps)',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> is a leaf: it takes no ' +
          'children',
      )
    }
    return {
      type: 'Raster',
      props: { key, columns, rows, cells },
      raster: { plugin: '' },
    }
  }
  function image(props, children) {
    const { source, columns, rows, alt, key } = props ?? {}
    if (typeof source !== 'object' || source === null) {
      throw new Error(
        'JSX element <Image> needs source: { png } or { rgba, width, ' +
          'height } of base64 bytes, or { file, format } or { shm, ' +
          'format, width, height } the terminal reads (ImageSource)',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Image> needs columns and rows, whole numbers of ' +
          'terminal cells',
      )
    }
    if (typeof alt !== 'string') {
      throw new Error(
        'JSX element <Image> needs alt, a string drawn where the picture ' +
          'cannot be',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error(
        'JSX element <Image> key is a non-empty string, its address for ' +
          '$.ui.blit, or absent',
      )
    }
    if (children.length > 0) {
      throw new Error('JSX element <Image> is a leaf: it takes no children')
    }
    const imageProps =
      key === undefined
        ? { source, columns, rows, alt }
        : { key, source, columns, rows, alt }
    return { type: 'Image', props: imageProps, image: { plugin: '' } }
  }
  function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- markdown (offset 176166267) ---
function markdown(props, children) {
    const { key, text, dimColor, onLinkPress, pressableLinks } = props ?? {}
    if (typeof text !== 'string') {
      throw new Error(
        'JSX element <Markdown> needs text, a string (the markdown)',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error('JSX element <Markdown> key is a non-empty string')
    }
    const named =
      key === undefined ? '<Markdown>' : '<Markdown key="' + key + '">'
    if (children.length > 0) {
      throw new Error(
        'JSX element ' + named + ' is a leaf: it takes no children (the ' +
          'markdown is its text prop)',
      )
    }
    if (dimColor !== undefined && typeof dimColor !== 'boolean') {
      throw new Error(
        'JSX element ' + named + ' dimColor is a boolean or absent',
      )
    }
    if (onLinkPress !== undefined && typeof onLinkPress !== 'function') {
      throw new Error(
        'JSX element ' + named + ' onLinkPress is a function or absent',
      )
    }
    if (onLinkPress !== undefined && key === undefined) {
      throw new Error(
        'JSX element <Markdown> with onLinkPress needs a key: its address, ' +
          'what e.element carries at ui.press',
      )
    }
    if (pressableLinks !== undefined && onLinkPress === undefined) {
      throw new Error(
        'JSX element ' + named + ' pressableLinks names the links ' +
          'onLinkPress answers; without onLinkPress no link is pressable',
      )
    }
    const isLinkList =
      pressableLinks === undefined ||
      (Array.isArray(pressableLinks) &&
        pressableLinks.every(href => typeof href === 'string' && href !== ''))
    if (!isLinkList) {
      throw new Error(
        'JSX element ' + named + ' pressableLinks is a list of hrefs ' +
          '(non-empty strings) or absent',
      )
    }
    const markdownProps = { text }
    if (key !== undefined) markdownProps.key = key
    if (dimColor !== undefined) markdownProps.dimColor = dimColor
    if (pressableLinks !== undefined) {
      markdownProps.pressableLinks = [...pressableLinks]
    }
    if (onLinkPress === undefined) {
      return { type: 'Markdown', props: markdownProps }
    }
    return {
      type: 'Markdown',
      props: markdownProps,
      press: { plugin: '', handle: ++pressCounter },
      onEvent: e => onLinkPress(e.link, e),
    }
  }
  function client(props, children) {
    const { module, key, props: data, width, height, flexGrow } = props ?? {}
    if (typeof module !== 'string' || module === '') {
      throw new Error(
        'JSX element <Client> needs module, a string literal: the path of ' +
          'the surface module that draws it, relative to this file ' +
          '("./board.tsx")',
      )
    }
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Client module="' + module + '"> needs a key: its ' +
          'address, what e.element carries at ui.message',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Client key="' + key + '"> is a leaf: it takes no ' +
          'children (the surface module draws its inside)',
      )
    }
    const clientProps = { key, module }
    if (data !== undefined) clientProps.props = data
    if (width !== undefined) clientProps.width = width
    if (height !== undefined) clientProps.height = height
    if (flexGrow !== undefined) clientProps.flexGrow = flexGrow
    if (autoFocusOf('Client', key, props)) clientProps.autoFocus = true
    return { type: 'Client', props: clientProps, client: { plugin: '' } }
  }
  function raster(props, children) {
    const { key, columns, rows, cells } = props ?? {}
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Raster> needs a key: its address, what $.ui.blit ' +
          'names to repaint it',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs columns and rows, ' +
          'whole numbers of terminal cells',
      )
    }
    if (typeof cells !== 'string') {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs cells, the base64 ' +
          'of columns * rows 12-byte cells (RasterProps)',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> is a leaf: it takes no ' +
          'children',
      )
    }
    return {
      type: 'Raster',
      props: { key, columns, rows, cells },
      raster: { plugin: '' },
    }
  }
  function image(props, children) {
    const { source, columns, rows, alt, key } = props ?? {}
    if (typeof source !== 'object' || source === null) {
      throw new Error(
        'JSX element <Image> needs source: { png } or { rgba, width, ' +
          'height } of base64 bytes, or { file, format } or { shm, ' +
          'format, width, height } the terminal reads (ImageSource)',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Image> needs columns and rows, whole numbers of ' +
          'terminal cells',
      )
    }
    if (typeof alt !== 'string') {
      throw new Error(
        'JSX element <Image> needs alt, a string drawn where the picture ' +
          'cannot be',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error(
        'JSX element <Image> key is a non-empty string, its address for ' +
          '$.ui.blit, or absent',
      )
    }
    if (children.length > 0) {
      throw new Error('JSX element <Image> is a leaf: it takes no children')
    }
    const imageProps =
      key === undefined
        ? { source, columns, rows, alt }
        : { key, source, columns, rows, alt }
    return { type: 'Image', props: imageProps, image: { plugin: '' } }
  }
  function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- client (offset 176168664) ---
function client(props, children) {
    const { module, key, props: data, width, height, flexGrow } = props ?? {}
    if (typeof module !== 'string' || module === '') {
      throw new Error(
        'JSX element <Client> needs module, a string literal: the path of ' +
          'the surface module that draws it, relative to this file ' +
          '("./board.tsx")',
      )
    }
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Client module="' + module + '"> needs a key: its ' +
          'address, what e.element carries at ui.message',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Client key="' + key + '"> is a leaf: it takes no ' +
          'children (the surface module draws its inside)',
      )
    }
    const clientProps = { key, module }
    if (data !== undefined) clientProps.props = data
    if (width !== undefined) clientProps.width = width
    if (height !== undefined) clientProps.height = height
    if (flexGrow !== undefined) clientProps.flexGrow = flexGrow
    if (autoFocusOf('Client', key, props)) clientProps.autoFocus = true
    return { type: 'Client', props: clientProps, client: { plugin: '' } }
  }
  function raster(props, children) {
    const { key, columns, rows, cells } = props ?? {}
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Raster> needs a key: its address, what $.ui.blit ' +
          'names to repaint it',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs columns and rows, ' +
          'whole numbers of terminal cells',
      )
    }
    if (typeof cells !== 'string') {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs cells, the base64 ' +
          'of columns * rows 12-byte cells (RasterProps)',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> is a leaf: it takes no ' +
          'children',
      )
    }
    return {
      type: 'Raster',
      props: { key, columns, rows, cells },
      raster: { plugin: '' },
    }
  }
  function image(props, children) {
    const { source, columns, rows, alt, key } = props ?? {}
    if (typeof source !== 'object' || source === null) {
      throw new Error(
        'JSX element <Image> needs source: { png } or { rgba, width, ' +
          'height } of base64 bytes, or { file, format } or { shm, ' +
          'format, width, height } the terminal reads (ImageSource)',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Image> needs columns and rows, whole numbers of ' +
          'terminal cells',
      )
    }
    if (typeof alt !== 'string') {
      throw new Error(
        'JSX element <Image> needs alt, a string drawn where the picture ' +
          'cannot be',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error(
        'JSX element <Image> key is a non-empty string, its address for ' +
          '$.ui.blit, or absent',
      )
    }
    if (children.length > 0) {
      throw new Error('JSX element <Image> is a leaf: it takes no children')
    }
    const imageProps =
      key === undefined
        ? { source, columns, rows, alt }
        : { key, source, columns, rows, alt }
    return { type: 'Image', props: imageProps, image: { plugin: '' } }
  }
  function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- raster (offset 176169892) ---
function raster(props, children) {
    const { key, columns, rows, cells } = props ?? {}
    if (typeof key !== 'string' || key === '') {
      throw new Error(
        'JSX element <Raster> needs a key: its address, what $.ui.blit ' +
          'names to repaint it',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs columns and rows, ' +
          'whole numbers of terminal cells',
      )
    }
    if (typeof cells !== 'string') {
      throw new Error(
        'JSX element <Raster key="' + key + '"> needs cells, the base64 ' +
          'of columns * rows 12-byte cells (RasterProps)',
      )
    }
    if (children.length > 0) {
      throw new Error(
        'JSX element <Raster key="' + key + '"> is a leaf: it takes no ' +
          'children',
      )
    }
    return {
      type: 'Raster',
      props: { key, columns, rows, cells },
      raster: { plugin: '' },
    }
  }
  function image(props, children) {
    const { source, columns, rows, alt, key } = props ?? {}
    if (typeof source !== 'object' || source === null) {
      throw new Error(
        'JSX element <Image> needs source: { png } or { rgba, width, ' +
          'height } of base64 bytes, or { file, format } or { shm, ' +
          'format, width, height } the terminal reads (ImageSource)',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Image> needs columns and rows, whole numbers of ' +
          'terminal cells',
      )
    }
    if (typeof alt !== 'string') {
      throw new Error(
        'JSX element <Image> needs alt, a string drawn where the picture ' +
          'cannot be',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error(
        'JSX element <Image> key is a non-empty string, its address for ' +
          '$.ui.blit, or absent',
      )
    }
    if (children.length > 0) {
      throw new Error('JSX element <Image> is a leaf: it takes no children')
    }
    const imageProps =
      key === undefined
        ? { source, columns, rows, alt }
        : { key, source, columns, rows, alt }
    return { type: 'Image', props: imageProps, image: { plugin: '' } }
  }
  function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- image (offset 176170893) ---
function image(props, children) {
    const { source, columns, rows, alt, key } = props ?? {}
    if (typeof source !== 'object' || source === null) {
      throw new Error(
        'JSX element <Image> needs source: { png } or { rgba, width, ' +
          'height } of base64 bytes, or { file, format } or { shm, ' +
          'format, width, height } the terminal reads (ImageSource)',
      )
    }
    if (!Number.isInteger(columns) || !Number.isInteger(rows)) {
      throw new Error(
        'JSX element <Image> needs columns and rows, whole numbers of ' +
          'terminal cells',
      )
    }
    if (typeof alt !== 'string') {
      throw new Error(
        'JSX element <Image> needs alt, a string drawn where the picture ' +
          'cannot be',
      )
    }
    if (key !== undefined && (typeof key !== 'string' || key === '')) {
      throw new Error(
        'JSX element <Image> key is a non-empty string, its address for ' +
          '$.ui.blit, or absent',
      )
    }
    if (children.length > 0) {
      throw new Error('JSX element <Image> is a leaf: it takes no children')
    }
    const imageProps =
      key === undefined
        ? { source, columns, rows, alt }
        : { key, source, columns, rows, alt }
    return { type: 'Image', props: imageProps, image: { plugin: '' } }
  }
  function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- link (offset 176172215) ---
function link(props, children) {
    const { href, label } = props ?? {}
    if (typeof href !== 'string') {
      throw new Error('JSX element <Link> needs href, a string (the URL)')
    }
    if (label !== undefined && typeof label !== 'string') {
      throw new Error('JSX element <Link> label is a string or absent')
    }
    const linkProps = label === undefined ? { href } : { href, label }
    return {
      type: 'Link',
      props: linkProps,
      ...(children.length > 0 && { children }),
    }
  }
  function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- h (offset 176172731) ---
function h(type, props, ...rest) {
    const children = []
    flatten(rest, children)
    if (typeof type === 'function') return type({ ...(props ?? {}), children })
    if (type === 'Button') return button(props, children)
    if (type === 'Input') return input(props, children)
    if (type === 'Select') return select(props, children)
    if (type === 'Svg') return svg(props, children)
    if (type === 'Progress') return progress(props, children)
    if (type === 'Link') return link(props, children)
    if (type === 'Code') return code(props, children)
    if (type === 'Markdown') return markdown(props, children)
    if (type === 'Client') return client(props, children)
    if (type === 'Raster') return raster(props, children)
    if (type === 'Image') return image(props, children)
    const intrinsic = Object.hasOwn(INTRINSIC, type)
      ? INTRINSIC[type]
      : undefined
    if (intrinsic === undefined) {
      // The tag name is the plugin's own source text, thrown in its
      // environment: the host reports it as a hook error.
      throw new Error(
        'JSX element <' + type + '> is not an element: a render hook ' +
          'draws with the table $.ui.resolve(e) returns (Box, Text, ' +
          'Button, Input, Select, Link, Code, Markdown, Client, Raster, ' +
          'Image, Svg, Progress) and what next(e) returned',
      )
    }
    const takesHover = intrinsic === 'Box' || intrinsic === 'Text'
    const hover = takesHover ? hoverOf(intrinsic, props) : undefined
    const cleaned = {}
    for (const [name, value] of Object.entries(props ?? {})) {
      if (
        name === 'ref' || name === 'children' ||
        (takesHover && name === 'hover') ||
        value === null || value === undefined
      ) {
        continue
      }
      if (name === 'key') {
        // A Box keeps its key, its hover scope's name; React's habit of a
        // number in a list is kept as its string. Elsewhere it is dropped.
        const isKept =
          intrinsic === 'Box' &&
          (typeof value === 'string' || typeof value === 'number')
        if (isKept) cleaned.key = String(value)
        continue
      }
      cleaned[name] = value
    }
    return {
      type: intrinsic,
      ...(Object.keys(cleaned).length > 0 && { props: cleaned }),
      ...(hover !== undefined && { hover }),
      ...(children.length > 0 && { children }),
    }
  }
  return { h, Fragment }
}

// --- u5 (offset 176207226) ---
function u5(e){return b(e)&&typeof e.plugin==="string"&&q_e(e.component)}function DCs(e,t,o){return e==="ui.render"&&u5(t)&&t.plugin===o}var L0i=oKe;var JAs=oRs*ole;var H0i={"session.start":(e)=>({cwd:e.cwd}),"session.attach":(e)=>({clientId:e.clientId}),"session.detach":(e)=>({clientId:e.clientId}),"session.measure":(e)=>({changed:e.changed}),"session.stop":(e)=>({isTurnRunning:e.isTurnRunning}),"session.state":(e)=>({status:e.status}),"session.end":(e)=>({sessionId:e.sessionId}),"prompt.change":(e)=>({text:e.text}),"turn.start":(e)=>({turnId:e.turnId}),"turn.recache":(e)=>({causes:e.causes}),"turn.complete":(e)=>({text:e.answer,...e.usage&&{usage:e.usage}})};var qn={"tool.call":(e)=>({deny:e}),"tool.check":(e)=>({decision:"deny",reason:e}),"tool.judge":(e)=>({decision:"deny",reason:e}),"tool.run":(e)=>({deny:e}),"tool.describe":void 0,"tool.offer":()=>({isOffered:!1}),"agent.offer":()=>({isOffered:!1}),"agent.spawn":(e)=>({deny:e}),"agent.report":(e)=>({consumed:e}),"prompt.submit":(e)=>({drop:e}),"prompt.mention":(e)=>({deny:e}),"prompt.fill":void 0,"prompt.suggest":void 0,"prompt.edit":void 0,"prompt.change":void 0,"prompt.autocomplete":void 0,"prompt.section":void 0,"prompt.context":void 0,"prompt.attachment":void 0,"prompt.compose":void 0,"command.run":(e)=>({text:e}),"command.describe":void 0,"config.set":(e)=>({deny:e}),"config.describe":void 0,"telemetry.log":(e)=>({deny:e}),"telemetry.mark":(e)=>({deny:e}),"skill.prompt":void 0,"attribution.text":void 0,"vcs.detect":void 0,"vcs.diff":void 0,"vcs.isolate":(e)=>({deny:e}),"vcs.list":void 0,"vcs.status":(e)=>({unknown:e}),"vcs.release":(e)=>({kept:e}),"plugin.register":(e)=>({refuse:e}),"session.start":void 0,"session.receive":(e)=>({consumed:e}),"session.append":(e)=>({deny:e}),"session.send":(e)=>({isDelivered:!1,reason:e}),"session.compact":(e)=>({skip:e}),"session.load":(e)=>({skip:e}),"session.attach":void 0,"session.detach":void 0,"session.measure":void 0,"session.stop":void 0,"session.state":void 0,"session.end":void 0,"turn.start":void 0,"turn.step":void 0,"turn.recache":void 0,"turn.complete":void 0,"ui.render":void 0,"ui.resolve":void 0,"ui.press":void 0,"ui.input":void 0,"ui.select":void 0,"ui.message":void 0,"ui.fault":void 0,"ui.pointer":void 0,"ui.scroll":(e)=>({deny:e}),"ui.focus":(e)=>({deny:e}),"ui.key":void 0,"ui.tip":void 0,"ui.offer":void 0,"ui.title":void 0,"ui.verbs":void 0,"engine.create":void 0};var N0i=new WeakMap;var BL=(e)=>typeof e==="number"&&Number.isInteger(e)&&e>=0;function ySn(e,t){let o=jL(e);for(let r=0;r<o;r+=1)if(r in e&&!t(e[r]))return!1;return!0}function _y(e){let t=jL(e),o=[];o.length=t;for(let r=0;r<t;r+=1)if(r in e)o[r]=e[r];return o}class QAs extends Ue{}var J2e=100;var wyr=`nested more than ${J2e} lists and objects deep`;function oxo(e,t="a tree"){if(e>J2e)throw new QAs(`${t} ${wyr}`)}function kOe(e,t){let o=[],r={parts:[e],at:0};while(r!==void 0){if(r.at>=r.parts.length){r=o.pop();continue}let n=t(r.parts[r.at],o.length+1);if(r.at+=1,n===!0)return!0;if(n!==!1)o.push(r),r={parts:n,at:0}}return!1}function ZSt(e,t){let o=new Map;return kOe(e,(r,n)=>{if(!(typeof r==="object"&&r!==null&&n>(o.get(r)??0)))return!1;return o.set(r,n),t+n>J2e||(Array.isArray(r)?_y(r):Object.values(r))})}var nml=(e)=>b(e)&&(e.type==="engine"?typeof e.ref==="number":tml(e.type)&&([e.props,e.hover,e.part].some(b)||Array.isArray(e.children)));function Fe(e){let t=new Set;return kOe(e,(o)=>{if(!(typeof o==="object"&&o!==null&&!t.has(o)&&!Ul(o)))return!1;return t.add(o),Array.isArray(o)?_y(o):Object.values(o)}),[...t].filter(nml)}function kve(e){let t=new Set,o=new Set,r=[...e];while(r.length>0){let n=r.pop();if(b(n)&&!o.has(n)){if(o.add(n),r.push(...[n.children].flat()),n.type==="engine")t.add(n.ref)}}return t}var byr=new Set(["AbovePrompt","AbovePromptList","Ask","Backdrop","BesidePrompt","BesidePromptList","CommandRow","ContextMenu","Pane","Placed","Underlay","UnderlayList"]);function oml(e){return b(e)&&b(e.props)&&!byr.has(e.component)}var rml=2199023255552,M6n=(e)=>BL(e)&&e>=rml;function KAs(e,t,o){if(e===void 0)return!0;if(Array.isArray(e))return e.some((n)=>KAs(n,t,o));if(!c_(e)||Object.keys(e).join()!==t)return!1;let r=e[t];return Array.isArray(r)?r.includes(o):r===o}var tac=(e)=>e.source.length+e.flags.length+e.text.length+32;var eml=262144;var VAs=8;var qAs=256;var d8t=65536;function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- DCs (offset 176207299) ---
function DCs(e,t,o){return e==="ui.render"&&u5(t)&&t.plugin===o}var L0i=oKe;var JAs=oRs*ole;var H0i={"session.start":(e)=>({cwd:e.cwd}),"session.attach":(e)=>({clientId:e.clientId}),"session.detach":(e)=>({clientId:e.clientId}),"session.measure":(e)=>({changed:e.changed}),"session.stop":(e)=>({isTurnRunning:e.isTurnRunning}),"session.state":(e)=>({status:e.status}),"session.end":(e)=>({sessionId:e.sessionId}),"prompt.change":(e)=>({text:e.text}),"turn.start":(e)=>({turnId:e.turnId}),"turn.recache":(e)=>({causes:e.causes}),"turn.complete":(e)=>({text:e.answer,...e.usage&&{usage:e.usage}})};var qn={"tool.call":(e)=>({deny:e}),"tool.check":(e)=>({decision:"deny",reason:e}),"tool.judge":(e)=>({decision:"deny",reason:e}),"tool.run":(e)=>({deny:e}),"tool.describe":void 0,"tool.offer":()=>({isOffered:!1}),"agent.offer":()=>({isOffered:!1}),"agent.spawn":(e)=>({deny:e}),"agent.report":(e)=>({consumed:e}),"prompt.submit":(e)=>({drop:e}),"prompt.mention":(e)=>({deny:e}),"prompt.fill":void 0,"prompt.suggest":void 0,"prompt.edit":void 0,"prompt.change":void 0,"prompt.autocomplete":void 0,"prompt.section":void 0,"prompt.context":void 0,"prompt.attachment":void 0,"prompt.compose":void 0,"command.run":(e)=>({text:e}),"command.describe":void 0,"config.set":(e)=>({deny:e}),"config.describe":void 0,"telemetry.log":(e)=>({deny:e}),"telemetry.mark":(e)=>({deny:e}),"skill.prompt":void 0,"attribution.text":void 0,"vcs.detect":void 0,"vcs.diff":void 0,"vcs.isolate":(e)=>({deny:e}),"vcs.list":void 0,"vcs.status":(e)=>({unknown:e}),"vcs.release":(e)=>({kept:e}),"plugin.register":(e)=>({refuse:e}),"session.start":void 0,"session.receive":(e)=>({consumed:e}),"session.append":(e)=>({deny:e}),"session.send":(e)=>({isDelivered:!1,reason:e}),"session.compact":(e)=>({skip:e}),"session.load":(e)=>({skip:e}),"session.attach":void 0,"session.detach":void 0,"session.measure":void 0,"session.stop":void 0,"session.state":void 0,"session.end":void 0,"turn.start":void 0,"turn.step":void 0,"turn.recache":void 0,"turn.complete":void 0,"ui.render":void 0,"ui.resolve":void 0,"ui.press":void 0,"ui.input":void 0,"ui.select":void 0,"ui.message":void 0,"ui.fault":void 0,"ui.pointer":void 0,"ui.scroll":(e)=>({deny:e}),"ui.focus":(e)=>({deny:e}),"ui.key":void 0,"ui.tip":void 0,"ui.offer":void 0,"ui.title":void 0,"ui.verbs":void 0,"engine.create":void 0};var N0i=new WeakMap;var BL=(e)=>typeof e==="number"&&Number.isInteger(e)&&e>=0;function ySn(e,t){let o=jL(e);for(let r=0;r<o;r+=1)if(r in e&&!t(e[r]))return!1;return!0}function _y(e){let t=jL(e),o=[];o.length=t;for(let r=0;r<t;r+=1)if(r in e)o[r]=e[r];return o}class QAs extends Ue{}var J2e=100;var wyr=`nested more than ${J2e} lists and objects deep`;function oxo(e,t="a tree"){if(e>J2e)throw new QAs(`${t} ${wyr}`)}function kOe(e,t){let o=[],r={parts:[e],at:0};while(r!==void 0){if(r.at>=r.parts.length){r=o.pop();continue}let n=t(r.parts[r.at],o.length+1);if(r.at+=1,n===!0)return!0;if(n!==!1)o.push(r),r={parts:n,at:0}}return!1}function ZSt(e,t){let o=new Map;return kOe(e,(r,n)=>{if(!(typeof r==="object"&&r!==null&&n>(o.get(r)??0)))return!1;return o.set(r,n),t+n>J2e||(Array.isArray(r)?_y(r):Object.values(r))})}var nml=(e)=>b(e)&&(e.type==="engine"?typeof e.ref==="number":tml(e.type)&&([e.props,e.hover,e.part].some(b)||Array.isArray(e.children)));function Fe(e){let t=new Set;return kOe(e,(o)=>{if(!(typeof o==="object"&&o!==null&&!t.has(o)&&!Ul(o)))return!1;return t.add(o),Array.isArray(o)?_y(o):Object.values(o)}),[...t].filter(nml)}function kve(e){let t=new Set,o=new Set,r=[...e];while(r.length>0){let n=r.pop();if(b(n)&&!o.has(n)){if(o.add(n),r.push(...[n.children].flat()),n.type==="engine")t.add(n.ref)}}return t}var byr=new Set(["AbovePrompt","AbovePromptList","Ask","Backdrop","BesidePrompt","BesidePromptList","CommandRow","ContextMenu","Pane","Placed","Underlay","UnderlayList"]);function oml(e){return b(e)&&b(e.props)&&!byr.has(e.component)}var rml=2199023255552,M6n=(e)=>BL(e)&&e>=rml;function KAs(e,t,o){if(e===void 0)return!0;if(Array.isArray(e))return e.some((n)=>KAs(n,t,o));if(!c_(e)||Object.keys(e).join()!==t)return!1;let r=e[t];return Array.isArray(r)?r.includes(o):r===o}var tac=(e)=>e.source.length+e.flags.length+e.text.length+32;var eml=262144;var VAs=8;var qAs=256;var d8t=65536;function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- ySn (offset 176209724) ---
function ySn(e,t){let o=jL(e);for(let r=0;r<o;r+=1)if(r in e&&!t(e[r]))return!1;return!0}function _y(e){let t=jL(e),o=[];o.length=t;for(let r=0;r<t;r+=1)if(r in e)o[r]=e[r];return o}class QAs extends Ue{}var J2e=100;var wyr=`nested more than ${J2e} lists and objects deep`;function oxo(e,t="a tree"){if(e>J2e)throw new QAs(`${t} ${wyr}`)}function kOe(e,t){let o=[],r={parts:[e],at:0};while(r!==void 0){if(r.at>=r.parts.length){r=o.pop();continue}let n=t(r.parts[r.at],o.length+1);if(r.at+=1,n===!0)return!0;if(n!==!1)o.push(r),r={parts:n,at:0}}return!1}function ZSt(e,t){let o=new Map;return kOe(e,(r,n)=>{if(!(typeof r==="object"&&r!==null&&n>(o.get(r)??0)))return!1;return o.set(r,n),t+n>J2e||(Array.isArray(r)?_y(r):Object.values(r))})}var nml=(e)=>b(e)&&(e.type==="engine"?typeof e.ref==="number":tml(e.type)&&([e.props,e.hover,e.part].some(b)||Array.isArray(e.children)));function Fe(e){let t=new Set;return kOe(e,(o)=>{if(!(typeof o==="object"&&o!==null&&!t.has(o)&&!Ul(o)))return!1;return t.add(o),Array.isArray(o)?_y(o):Object.values(o)}),[...t].filter(nml)}function kve(e){let t=new Set,o=new Set,r=[...e];while(r.length>0){let n=r.pop();if(b(n)&&!o.has(n)){if(o.add(n),r.push(...[n.children].flat()),n.type==="engine")t.add(n.ref)}}return t}var byr=new Set(["AbovePrompt","AbovePromptList","Ask","Backdrop","BesidePrompt","BesidePromptList","CommandRow","ContextMenu","Pane","Placed","Underlay","UnderlayList"]);function oml(e){return b(e)&&b(e.props)&&!byr.has(e.component)}var rml=2199023255552,M6n=(e)=>BL(e)&&e>=rml;function KAs(e,t,o){if(e===void 0)return!0;if(Array.isArray(e))return e.some((n)=>KAs(n,t,o));if(!c_(e)||Object.keys(e).join()!==t)return!1;let r=e[t];return Array.isArray(r)?r.includes(o):r===o}var tac=(e)=>e.source.length+e.flags.length+e.text.length+32;var eml=262144;var VAs=8;var qAs=256;var d8t=65536;function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- _y (offset 176209813) ---
function _y(e){let t=jL(e),o=[];o.length=t;for(let r=0;r<t;r+=1)if(r in e)o[r]=e[r];return o}class QAs extends Ue{}var J2e=100;var wyr=`nested more than ${J2e} lists and objects deep`;function oxo(e,t="a tree"){if(e>J2e)throw new QAs(`${t} ${wyr}`)}function kOe(e,t){let o=[],r={parts:[e],at:0};while(r!==void 0){if(r.at>=r.parts.length){r=o.pop();continue}let n=t(r.parts[r.at],o.length+1);if(r.at+=1,n===!0)return!0;if(n!==!1)o.push(r),r={parts:n,at:0}}return!1}function ZSt(e,t){let o=new Map;return kOe(e,(r,n)=>{if(!(typeof r==="object"&&r!==null&&n>(o.get(r)??0)))return!1;return o.set(r,n),t+n>J2e||(Array.isArray(r)?_y(r):Object.values(r))})}var nml=(e)=>b(e)&&(e.type==="engine"?typeof e.ref==="number":tml(e.type)&&([e.props,e.hover,e.part].some(b)||Array.isArray(e.children)));function Fe(e){let t=new Set;return kOe(e,(o)=>{if(!(typeof o==="object"&&o!==null&&!t.has(o)&&!Ul(o)))return!1;return t.add(o),Array.isArray(o)?_y(o):Object.values(o)}),[...t].filter(nml)}function kve(e){let t=new Set,o=new Set,r=[...e];while(r.length>0){let n=r.pop();if(b(n)&&!o.has(n)){if(o.add(n),r.push(...[n.children].flat()),n.type==="engine")t.add(n.ref)}}return t}var byr=new Set(["AbovePrompt","AbovePromptList","Ask","Backdrop","BesidePrompt","BesidePromptList","CommandRow","ContextMenu","Pane","Placed","Underlay","UnderlayList"]);function oml(e){return b(e)&&b(e.props)&&!byr.has(e.component)}var rml=2199023255552,M6n=(e)=>BL(e)&&e>=rml;function KAs(e,t,o){if(e===void 0)return!0;if(Array.isArray(e))return e.some((n)=>KAs(n,t,o));if(!c_(e)||Object.keys(e).join()!==t)return!1;let r=e[t];return Array.isArray(r)?r.includes(o):r===o}var tac=(e)=>e.source.length+e.flags.length+e.text.length+32;var eml=262144;var VAs=8;var qAs=256;var d8t=65536;function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- oxo (offset 176209997) ---
function oxo(e,t="a tree"){if(e>J2e)throw new QAs(`${t} ${wyr}`)}function kOe(e,t){let o=[],r={parts:[e],at:0};while(r!==void 0){if(r.at>=r.parts.length){r=o.pop();continue}let n=t(r.parts[r.at],o.length+1);if(r.at+=1,n===!0)return!0;if(n!==!1)o.push(r),r={parts:n,at:0}}return!1}function ZSt(e,t){let o=new Map;return kOe(e,(r,n)=>{if(!(typeof r==="object"&&r!==null&&n>(o.get(r)??0)))return!1;return o.set(r,n),t+n>J2e||(Array.isArray(r)?_y(r):Object.values(r))})}var nml=(e)=>b(e)&&(e.type==="engine"?typeof e.ref==="number":tml(e.type)&&([e.props,e.hover,e.part].some(b)||Array.isArray(e.children)));function Fe(e){let t=new Set;return kOe(e,(o)=>{if(!(typeof o==="object"&&o!==null&&!t.has(o)&&!Ul(o)))return!1;return t.add(o),Array.isArray(o)?_y(o):Object.values(o)}),[...t].filter(nml)}function kve(e){let t=new Set,o=new Set,r=[...e];while(r.length>0){let n=r.pop();if(b(n)&&!o.has(n)){if(o.add(n),r.push(...[n.children].flat()),n.type==="engine")t.add(n.ref)}}return t}var byr=new Set(["AbovePrompt","AbovePromptList","Ask","Backdrop","BesidePrompt","BesidePromptList","CommandRow","ContextMenu","Pane","Placed","Underlay","UnderlayList"]);function oml(e){return b(e)&&b(e.props)&&!byr.has(e.component)}var rml=2199023255552,M6n=(e)=>BL(e)&&e>=rml;function KAs(e,t,o){if(e===void 0)return!0;if(Array.isArray(e))return e.some((n)=>KAs(n,t,o));if(!c_(e)||Object.keys(e).join()!==t)return!1;let r=e[t];return Array.isArray(r)?r.includes(o):r===o}var tac=(e)=>e.source.length+e.flags.length+e.text.length+32;var eml=262144;var VAs=8;var qAs=256;var d8t=65536;function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- kOe (offset 176210062) ---
function kOe(e,t){let o=[],r={parts:[e],at:0};while(r!==void 0){if(r.at>=r.parts.length){r=o.pop();continue}let n=t(r.parts[r.at],o.length+1);if(r.at+=1,n===!0)return!0;if(n!==!1)o.push(r),r={parts:n,at:0}}return!1}function ZSt(e,t){let o=new Map;return kOe(e,(r,n)=>{if(!(typeof r==="object"&&r!==null&&n>(o.get(r)??0)))return!1;return o.set(r,n),t+n>J2e||(Array.isArray(r)?_y(r):Object.values(r))})}var nml=(e)=>b(e)&&(e.type==="engine"?typeof e.ref==="number":tml(e.type)&&([e.props,e.hover,e.part].some(b)||Array.isArray(e.children)));function Fe(e){let t=new Set;return kOe(e,(o)=>{if(!(typeof o==="object"&&o!==null&&!t.has(o)&&!Ul(o)))return!1;return t.add(o),Array.isArray(o)?_y(o):Object.values(o)}),[...t].filter(nml)}function kve(e){let t=new Set,o=new Set,r=[...e];while(r.length>0){let n=r.pop();if(b(n)&&!o.has(n)){if(o.add(n),r.push(...[n.children].flat()),n.type==="engine")t.add(n.ref)}}return t}var byr=new Set(["AbovePrompt","AbovePromptList","Ask","Backdrop","BesidePrompt","BesidePromptList","CommandRow","ContextMenu","Pane","Placed","Underlay","UnderlayList"]);function oml(e){return b(e)&&b(e.props)&&!byr.has(e.component)}var rml=2199023255552,M6n=(e)=>BL(e)&&e>=rml;function KAs(e,t,o){if(e===void 0)return!0;if(Array.isArray(e))return e.some((n)=>KAs(n,t,o));if(!c_(e)||Object.keys(e).join()!==t)return!1;let r=e[t];return Array.isArray(r)?r.includes(o):r===o}var tac=(e)=>e.source.length+e.flags.length+e.text.length+32;var eml=262144;var VAs=8;var qAs=256;var d8t=65536;function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- ZSt (offset 176210277) ---
function ZSt(e,t){let o=new Map;return kOe(e,(r,n)=>{if(!(typeof r==="object"&&r!==null&&n>(o.get(r)??0)))return!1;return o.set(r,n),t+n>J2e||(Array.isArray(r)?_y(r):Object.values(r))})}var nml=(e)=>b(e)&&(e.type==="engine"?typeof e.ref==="number":tml(e.type)&&([e.props,e.hover,e.part].some(b)||Array.isArray(e.children)));function Fe(e){let t=new Set;return kOe(e,(o)=>{if(!(typeof o==="object"&&o!==null&&!t.has(o)&&!Ul(o)))return!1;return t.add(o),Array.isArray(o)?_y(o):Object.values(o)}),[...t].filter(nml)}function kve(e){let t=new Set,o=new Set,r=[...e];while(r.length>0){let n=r.pop();if(b(n)&&!o.has(n)){if(o.add(n),r.push(...[n.children].flat()),n.type==="engine")t.add(n.ref)}}return t}var byr=new Set(["AbovePrompt","AbovePromptList","Ask","Backdrop","BesidePrompt","BesidePromptList","CommandRow","ContextMenu","Pane","Placed","Underlay","UnderlayList"]);function oml(e){return b(e)&&b(e.props)&&!byr.has(e.component)}var rml=2199023255552,M6n=(e)=>BL(e)&&e>=rml;function KAs(e,t,o){if(e===void 0)return!0;if(Array.isArray(e))return e.some((n)=>KAs(n,t,o));if(!c_(e)||Object.keys(e).join()!==t)return!1;let r=e[t];return Array.isArray(r)?r.includes(o):r===o}var tac=(e)=>e.source.length+e.flags.length+e.text.length+32;var eml=262144;var VAs=8;var qAs=256;var d8t=65536;function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- Fe (offset 176210601) ---
function Fe(e){let t=new Set;return kOe(e,(o)=>{if(!(typeof o==="object"&&o!==null&&!t.has(o)&&!Ul(o)))return!1;return t.add(o),Array.isArray(o)?_y(o):Object.values(o)}),[...t].filter(nml)}function kve(e){let t=new Set,o=new Set,r=[...e];while(r.length>0){let n=r.pop();if(b(n)&&!o.has(n)){if(o.add(n),r.push(...[n.children].flat()),n.type==="engine")t.add(n.ref)}}return t}var byr=new Set(["AbovePrompt","AbovePromptList","Ask","Backdrop","BesidePrompt","BesidePromptList","CommandRow","ContextMenu","Pane","Placed","Underlay","UnderlayList"]);function oml(e){return b(e)&&b(e.props)&&!byr.has(e.component)}var rml=2199023255552,M6n=(e)=>BL(e)&&e>=rml;function KAs(e,t,o){if(e===void 0)return!0;if(Array.isArray(e))return e.some((n)=>KAs(n,t,o));if(!c_(e)||Object.keys(e).join()!==t)return!1;let r=e[t];return Array.isArray(r)?r.includes(o):r===o}var tac=(e)=>e.source.length+e.flags.length+e.text.length+32;var eml=262144;var VAs=8;var qAs=256;var d8t=65536;function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- kve (offset 176210790) ---
function kve(e){let t=new Set,o=new Set,r=[...e];while(r.length>0){let n=r.pop();if(b(n)&&!o.has(n)){if(o.add(n),r.push(...[n.children].flat()),n.type==="engine")t.add(n.ref)}}return t}var byr=new Set(["AbovePrompt","AbovePromptList","Ask","Backdrop","BesidePrompt","BesidePromptList","CommandRow","ContextMenu","Pane","Placed","Underlay","UnderlayList"]);function oml(e){return b(e)&&b(e.props)&&!byr.has(e.component)}var rml=2199023255552,M6n=(e)=>BL(e)&&e>=rml;function KAs(e,t,o){if(e===void 0)return!0;if(Array.isArray(e))return e.some((n)=>KAs(n,t,o));if(!c_(e)||Object.keys(e).join()!==t)return!1;let r=e[t];return Array.isArray(r)?r.includes(o):r===o}var tac=(e)=>e.source.length+e.flags.length+e.text.length+32;var eml=262144;var VAs=8;var qAs=256;var d8t=65536;function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- oml (offset 176211146) ---
function oml(e){return b(e)&&b(e.props)&&!byr.has(e.component)}var rml=2199023255552,M6n=(e)=>BL(e)&&e>=rml;function KAs(e,t,o){if(e===void 0)return!0;if(Array.isArray(e))return e.some((n)=>KAs(n,t,o));if(!c_(e)||Object.keys(e).join()!==t)return!1;let r=e[t];return Array.isArray(r)?r.includes(o):r===o}var tac=(e)=>e.source.length+e.flags.length+e.text.length+32;var eml=262144;var VAs=8;var qAs=256;var d8t=65536;function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- KAs (offset 176211254) ---
function KAs(e,t,o){if(e===void 0)return!0;if(Array.isArray(e))return e.some((n)=>KAs(n,t,o));if(!c_(e)||Object.keys(e).join()!==t)return!1;let r=e[t];return Array.isArray(r)?r.includes(o):r===o}var tac=(e)=>e.source.length+e.flags.length+e.text.length+32;var eml=262144;var VAs=8;var qAs=256;var d8t=65536;function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- Zn (offset 176211561) ---
function Zn(e){if(e===void 0)return"undefined";if(typeof e==="function")return"a function";if(typeof e==="object"&&e){let t=Object.prototype.toString.call(e).replace(/^\[object |\]$/g,"");return t==="Object"?"an object":`a ${t}`}return`a ${typeof e}`}import*as Qn from"util/types";function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- QSt (offset 176211842) ---
function QSt(e){return Qn.isRegExp(e)||e===RegExp.prototype}var f5=(e)=>c_(e)&&!QSt(e);var ir=(e)=>e?.paths.some((t)=>t.length===0)===!0;var cit="__proto__";function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- EC (offset 176211999) ---
function EC(e,t){let o=Object.create(null);for(let[r,n]of Object.entries(e))if(r!==cit&&t(n,r))o[r]=n;return o}var YEc=(e)=>Object.freeze(EC(b(e)?e:{},(t)=>typeof t==="string"));function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- YAs (offset 176212177) ---
function YAs(e,t){let o=new Set(nIe(t,e));for(let s of nIe(Od(t),e))o.add(s);let r=new Set(o);for(let s of o)for(let i of Q2(s,e))r.add(i);let n=new Set;for(let s of r){n.add(s);for(let i of uye(s))n.add(i)}return[...n]}function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- pr (offset 176212397) ---
function pr(e,t){let o=[];for(let n of e.paths)if(n[0]===t)o.push(n.slice(1));let r=e.agents?.filter((n)=>n.path[0]===t).map((n)=>({...n,path:n.path.slice(1)}));return o.length>0||r?.length?{...e,paths:o,...r&&{agents:r}}:void 0}var XEc=Object.freeze({});var ar=Object.freeze({"tool.call":[["tool"]],"tool.check":[["tool"]],"tool.judge":[["tool"]],"tool.run":[["tool"]],"agent.call":[["tool"]],"tool.describe":[["tool"]],"tool.offer":[["tool"]],"classic.PreToolUse":[["tool"]],"classic.PostToolUse":[["tool_name"]],"classic.PostToolUseFailure":[["tool_name"]],"classic.PermissionRequest":[["tool_name"]],"classic.PermissionDenied":[["tool_name"]],"classic.PreSkillShellCommand":[["tool_name"]],"classic.PostToolBatch":[["tool_calls","tool_name"]],"session.append":[["origin","tool"]],"session.compact":[["messages","toolUses","tool"]],"session.load":[["messages","toolUses","tool"]],"ui.render":[["props","tool"],["props","calls","tool"]]});var _yr=(e)=>Object.hasOwn(ar,e)?ar[e]:void 0;var fr=(e,t,o)=>ir(e)&&typeof t==="string"&&typeof o==="string"&&YAs(e.table,o).includes(t);function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- XAs (offset 176213476) ---
function XAs(e){let t=typeof e==="function";return QSt(e)?String(e):Array.isArray(e)?e.map(XAs).join("|"):f5(e)?`{${Object.entries(e).map(([o,r])=>f5(r)?`${o} has ${XAs(r)}`:`${o}=${XAs(r)}`).join(", ")}}`:t?"function":String(e)}var bOe=(e)=>lwt.partsOf(e)??{source:String(Reflect.get(RegExp.prototype,"source",e)),flags:String(Reflect.get(RegExp.prototype,"flags",e))};var es="w";var ts=(e)=>Array.from(e,(t)=>$n(t)===t?es:t).join("");function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- os (offset 176213912) ---
function os(e){let t=e.source.startsWith("^(")&&e.source.endsWith(")$");return e.flags===""&&UCs.test(ts(e.source))&&(t||e.source.split("|").every((o)=>o.startsWith("^")&&o.endsWith("$")))}var mr=(e,t,o)=>ir(e.names)&&typeof o==="string"&&os(bOe(t))&&YAs(e.names.table,o).some((r)=>e.test(t,r));function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- ur (offset 176214207) ---
function ur(e,t){return e.names===void 0?e:{test:e.test,names:pr(e.names,t)}}function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- pt (offset 176214284) ---
function pt(e,t){let o=new Set([e]),r=[{items:e,next:0,end:e.length}];for(let n=r.at(-1);n!==void 0;n=r.at(-1)){if(!(n.next<n.end)){r.pop();continue}let s=n.next++;if(!(s in n.items))continue;let i=n.items[s];if(!Array.isArray(i)){if(t(i))return!0}else if(!o.has(i))o.add(i),r.push({items:i,next:0,end:i.length})}return!1}var dr=(e)=>typeof e==="object"&&e!==null&&typeof e.toString!=="function"?"[object Object]":String(e);function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- uit (offset 176214708) ---
function uit(e,t,o){if(Array.isArray(e))return Array.prototype.some.call(e,(s)=>uit(s,t,o));if(Array.isArray(t))return pt(t,(s)=>uit(e,s,o));let r=o.names?.agents?.find((s)=>s.path.length===0);if(r!==void 0&&typeof t==="string")return r.namesOf(t,QSt(e)?bOe(e).source:void 0).some((s)=>uit(e,s,{test:o.test}));let{names:n}=o;if(n?.held&&ir(n)&&typeof t==="string"){let s={...o,names:{...n,held:void 0}};return n.held(t,(i)=>uit(e,i,s),QSt(e)?bOe(e).source:void 0)}if(typeof e!=="object"||e===null)return e===t||fr(o.names,e,t);if(c_(e)){if(typeof t!=="object"||!t)return!1;for(let s of Object.keys(e))if(Object.hasOwn(t,s)?!uit(e[s],t[s],ur(o,s)):!(Array.isArray(e[s])&&e[s].includes(void 0)))return!1;return!0}return QSt(e)&&(o.test(e,dr(t))||mr(o,e,t))}function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- exo (offset 176215463) ---
function exo(e,t,o=""){let r;if(Array.isArray(e))return Array.prototype.some.call(e,(n)=>(r=exo(n,t,o),r!==void 0)),r;if(Array.isArray(t))return pt(t,(n)=>(r=exo(e,n,o),r!==void 0)),r;if(!f5(e))return;if(t===null)return{path:o,kind:"null"};switch(typeof t){case"string":return{path:o,kind:"string"};case"number":return{path:o,kind:"number"};case"boolean":return{path:o,kind:"boolean"};case"bigint":return{path:o,kind:"bigint"};case"object":break;case"undefined":case"symbol":case"function":return}for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;if(r=exo(e[n],t[n],o===""?n:`${o}.${n}`),r!==void 0)return r}return}function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- I0i (offset 176216089) ---
function I0i(e,t,o){let r=o.path.split(".").at(-1)??o.path;return`hooks module ${e}: on('${t}') matcher at ${o.path} is a nested object, but e.${o.path} is a ${o.kind} there, which an object matcher can never match (a matcher has no operator keys); the hook will not run for it. A ${o.kind} is matched by the literal value or, as a string, by a RegExp, e.g. { ${r}: /^prefix/ }`}var M0i=32;var c8t="$$regex";var cr=(e)=>/\([^()]*[+*?}

// --- n (offset 176263461) ---
function n(i){if(r||typeof i==="string")return i;if(i.type==="Image")return r=!0,{...i,props:{...i.props,alt:e.props.label}};return i.type==="Box"&&i.props?.display!=="none"?{...i,children:i.children?.map(n)}:i}let s=t.map(n);return r?{...e,children:s}:o}

// --- rm (offset 176264040) ---
function rm(Q,Ko){let{depth:At,inInline:Pe,concealedBy:Ot,hoverScope:Xo,siblingBoxKeys:pm}=Ko,{inButton:ke,inAbsolute:Wo,inBlur:Ce}=Ko;if(++a.nodes>Nfe&&!a.isHeld)return ce(`more than ${Nfe} nodes`,a.budget);if(I||=(f||m)&&O>0,y&&O>0)return"something after the engine's node, which comes last in a CommandRow";if(typeof Q==="string"){if(At===0)return"the root must be an element";if(Eyr.test(Q))return"a text child holds U+2800 followed by a combining mark that image cells use; remove one of them";if(zL(Q))return"a text child holds a control character (an escape sequence)";if(p8t.test(Q))return"a text child opens with a combining mark that image cells use, which could join the text before it; put a character before the mark";if(u)a.rows+=(Pe?0:1)+y8t(Q,L6n,k.rowsMax);return}if(!b(Q))return`node is ${QZ(Q)}`;let x=Q,{props:L,children:M,ref:Vo}=x,Go=x.type==="engine";if(Go&&M6n(Vo)&&q_e(t))return E.size===E.add(Vo).size?"an element passed in props is placed twice":void 0;let Pt=x.type==="Svg"&&b(L)&&L.isInteractive===!0;if(ke!==void 0&&(Go||Pt||uCs(x.type)&&!["Text","Box","Image","Svg"].includes(x.type)))return`${Pt?"interactive ":""}${Go?"engine node":String(x.type)} inside ${ke} (a Button holds strings, Text, Box, Image and a still Svg)`;if(x.type==="engine"){if(O+=1,Pe)return"engine node inside an inline element";if(Ot!==void 0)return`engine node under a ${Ot}`;let h=Object.keys(x).find((B)=>B!=="type"&&B!=="ref"&&Q[B]!==void 0);if(h!==void 0)return`engine node takes only type and ref, not ${h}`;return BL(Vo)?void 0:"engine node without a ref"}if(x.type==="Shader")return++tt===1&&!Pe?EA(x,t)??lt(Array.isArray(M)?M[0]:void 0,{...Ko,depth:At+1},a):"a second Shader, or one inside a Text: a Backdrop holds one, at its root or in a Box";if(!uCs(x.type))return typeof x.type==="string"?`"${String(x.type)}" is not an element (the elements are ${Object.keys(kSn).join(", ")}, from $.ui.resolve(e))`:`unknown element type ${QZ(x.type)}`;if(Pe&&kSn[x.type]==="block")return`${x.type} inside an inline element`;if(g!==void 0&&!g.includes(x.type))return`${x.type} is not an element of the ${r} surface`;let wn=t==="Backdrop";if(wn&&x.type!=="Box"&&x.type!=="Text"&&x.type!=="Svg")return`${x.type} in a Backdrop, which draws only Box, Text, Svg and Shader: take it out`;if(t==="BesidePromptList"||t==="UnderlayList")return"a tree of its own: hide or reorder in what next(e) gets, and answer what it answers";if(t==="Placeholder")return"a tree of its own: rewrite props.text in what next(e) gets, and answer what it answers";if((t??s)==="BesidePrompt"&&(x.hover!==void 0||x.type!=="Box"&&x.type!=="Text"&&x.type!=="Client"))return`${x.type}${x.hover===void 0?"":" with hover"} in a BesidePrompt cell, which draws only Box, Text and Client, with no hover: take it out`;if(c&&!["Box","Text","Raster","Client"].includes(x.type))return`${x.type} in an Underlay, which draws only Box, Text, Raster and Client: take it out`;if(c&&x.hover!==void 0)return`${x.type} hover in an Underlay, which no pointer reaches: take it out`;if(t==="StatusLine"&&!["Box","Text","Link"].includes(x.type))return`${x.type} in a StatusLine, which draws only Box, Text and Link: take it out`;if(m&&(x.hover!==void 0||x.press!==void 0||!["Box","Text","Link","Code","Markdown"].includes(x.type)))return`${x.type} in an Ask, which draws only Box, Text, Link, Code and Markdown, with no hover or press: take it out`;if(y&&(x.hover!==void 0||!["Box","Text"].includes(x.type)))return`${x.type} in a CommandRow, which draws only Box and Text, with no hover: take it out`;if(Ce&&(Pt||!["Box","Text","Svg"].includes(x.type)))return`${Pt?"interactive ":""}${x.type} inside a blurred Box, which holds only Box, Text and a still Svg`;if(oHi(x.type)){let R=x.type==="Button"&&b(L)?`Button "${GL(L.key)}"`:x.type,B=pHi[x.type](x,r)??(wn&&x.type==="Svg"?wHi(x):void 0)??kHi(x,S)??dCs(x,R,Xo);if(B!==void 0)return B;let rt=x.type==="Button"&&Array.isArray(M),me=rt&&Poe(M),nt=new Set,_e=a.rows,st=(rt?M:[]).reduce((qo,cm)=>qo??lt(cm,{depth:At+1,inInline:!me,concealedBy:Ot,hoverScope:Xo,siblingBoxKeys:nt,inButton:R,inAbsolute:Wo,inBlur:Ce},a),void 0);if(st!==void 0)return st;if(u&&!k.isMarkdownDrawn&&x.type==="Markdown")return"Markdown around the dialog (its rows are not bounded there)";let It=u&&x.type==="Client"?Object.keys(b(L)?L:{}).find((qo)=>Tyr.has(qo)):void 0;if(It!==void 0)return`${x.type} prop "${It}" around the dialog`;let F=x;if(me&&F.type==="Button"&&F.props.label.trim()==="")return`${R} has no name: give it a label, a text, or a picture with an alt`;let zo=F.type==="Client"&&i!==void 0,Jo=u?gHi(F,k.rowsMax):0,um=_e+(zo?i(F):Jo),dm=F.type==="Button"&&S8t(F)!==F;if(a.rows=dm?a.rows+Jo:Math.max(me?a.rows:0,um),D||=zo&&!a.isHeld,a.rasterCells+=F.type==="Raster"?F.props.columns*F.props.rows:0,a.rasterCells>_Cs&&!a.isHeld)return ce(`more than ${_Cs} Raster cells in one tree`,a.budget);return a.imageBytes+=F.type==="Image"?ys(F.props.source):0,a.imageBytes>gCs&&!a.isHeld?ce(`more than ${gCs} bytes of Image source in one tree`,a.budget):void 0}if(!Pe&&kSn[x.type]==="inline")a.rows+=1;let Tn=Ot,En=0,be=b(L)?L:{},Ct=x.type==="Box"?be.key:void 0,Rn=Ct===void 0?void 0:rxo(Ct,pm);if(Rn!==void 0)n?.(Rn);let{hover:ot}=x,am=b(ot)&&ot.scope!==void 0&&ot.display!==void 0,fm=Ct!==void 0&&be.display==="none"&&!am,On=Ct===void 0?Xo:fm?"hidden":"live",Pn=dCs(x,x.type,On);if(Pn!==void 0)return Pn;let _t=b(ot)?ot:{},mm=[...W0t].find((h)=>_t[h]!==void 0),jt=_t.display===void 0?mm:"display";if(u&&jt!==void 0)return`${x.type} hover prop "${jt}" around the dialog`;if(ke!==void 0&&jt!==void 0)return`Box hover prop "${jt}" inside ${ke}, ${Ys}`;if(x.type==="Link"){let h=Oyr(x);if(h!==void 0)return h;let{href:R,label:B}=L,rt=twt(R)?bSn(R):"",me=Myr(R,r??"terminal")===void 0,nt=!(Array.isArray(M)&&M.length>0)&&B===void 0,_e=Iyr(x),vt=nt||!me?_e:`${_e} ${rt}`;if(u)a.rows+=y8t(vt,L6n,k.rowsMax)}else if(L!==void 0){if(!b(L))return`${x.type} props is ${QZ(L)}`;for(let[h,R]of Object.entries(L)){if(x.type==="Box"&&h==="key")continue;let B=x.type==="Text"&&h==="alt";if(!hml[x.type].has(h))return`${x.type} prop "${h}" is not allowed`;if(y&&(x.type==="Box"||!fml.has(h)))return`${x.type} prop "${h}" in a CommandRow, which is one line of styled text`;if(typeof R!=="string"&&typeof R!=="number"&&typeof R!=="boolean")return`${x.type} prop "${h}" is ${QZ(R)}`;if(Ryr(h,R))continue;let me=cxo(h,R);if(me!==void 0)return`${x.type} prop "${h}" ${me}`;let nt=t==="BesidePrompt"&&L.position==="absolute"&&!Wo;if(h==="anchor"&&!nt)return'Box prop "anchor" is for the outermost absolute Box of a BesidePrompt cell';if(h==="anchor"&&L.top!==void 0)return'Box prop "anchor" with "top": an anchored Box is placed by "bottom"';let _e=h==="blur"||W0t.has(h)||h==="position"&&R==="absolute"||/^overflow[XY]$/.test(h)&&R==="scroll"||g8t.has(h)&&typeof R==="number"&&R<0;if(ke!==void 0&&_e)return`Box prop "${h}" ${String(R)} inside ${ke}, ${Ys}`;if(h==="overflowY"&&(t!=="Pane"||++a.scrollers>1))return'Box prop "overflowY" is "scroll" on one Box of a Pane alone';let st=h==="position"||h==="blur"||Tyr.has(h)||W0t.has(h),vt=m&&(x.type==="Box"&&!dml.has(h)||typeof R==="number"&&!BL(R));if(u&&st||vt)return`${x.type} prop "${h}" around the dialog`;if(gml.has(h))Tn??=`${x.type} with prop "${h}"`;let Nt=typeof R==="number"?Math.abs(R):g8t.has(h)&&dxo(R)?lxo[R].down:void 0;if(Nt!==void 0)a.rows+=Nt*(_ml[h]??0),En+=h==="gap"||h==="rowGap"?Nt:0;else if(h==="borderStyle")a.rows+=lml}}let Se=x.type==="Box"&&be.blur!==void 0,Yo=t??s;if(bn||=Se,Se&&(c||Yo==="Backdrop"||Yo==="BesidePrompt"))return`Box prop "blur" in ${Yo}, which draws no blur: take it out`;if(Se&&Ce)return"a blurred Box inside a blurred Box";if(!(!Se||be.position==="absolute"||Array.isArray(M)&&M.some((h)=>b(h)&&h.type==="Box"&&b(h.props)&&h.props.position==="absolute")))return'Box prop "blur" on a Box in the flow: give it position "absolute", or a child that has it';if((be.overflowX==="scroll"||_t.display!==void 0)&&(Se||Ce))return`Box with ${_t.display===void 0?'overflowX "scroll"':"hover display"} at or inside a blurred Box`;if(Ce&&be.overflow==="hidden")return'Box with overflow "hidden" inside a blurred Box: set it on the blurred Box';if(Se&&++a.blurs>axo&&!a.isHeld)return ce(`more than ${axo} blurred Boxes in one tree`,a.budget);if(M!==void 0){if(!Array.isArray(M))return`${x.type} children is ${QZ(M)}`;a.rows+=En*M.length;let h=new Set;for(let R of M){let B=lt(R,{depth:At+1,inInline:Pe||kSn[x.type]==="inline",concealedBy:Tn,hoverScope:On,siblingBoxKeys:h,inButton:ke,inAbsolute:Wo||be.position==="absolute",inBlur:Ce||Se},a);if(B!==void 0)return B}}return}let nm=lt(e,{depth:0,inInline:!1,concealedBy:void 0,hoverScope:"none",siblingBoxKeys:new Set,inButton:void 0,inAbsolute:!1,inBlur:!1},a),Sn=u&&a.rows>k.rowsMax,Rt=Sn?`more than ${k.rowsMax} rows around the dialog`:void 0,sm=!f&&!m?Rt:O!==1?`${O} engine nodes; ${t} is drawn by exactly one`:I?"draws below the dialog":Rt,im=bn&&O>0?'Box prop "blur" in a tree that holds an engine node, which its spread could cover':void 0,Oe=nm??im??sm;if(Oe!==void 0&&Oe===Rt)ce(Oe,a.budget);if(a.budget!==void 0)a.budget.isOverRows=Sn&&Oe===Rt,a.budget.isClientAdded=D;if(Oe===void 0)p?.(a.rows,k.rowsMax);return Oe}

// --- r (offset 176275417) ---
function r(n){if(n.type==="Code"){o+=1;let{format:f,startLine:u,...m}=n.props,y=_8t(m.source,f);if(y?.kind!=="refused")return n;return t({ordinal:o,path:m.path===void 0?void 0:GL(m.path),problem:y.problem}),{...n,props:m}}if(!(n.type==="Box"||n.type==="Text"||n.type==="Link"))return n;let{children:i}=n,p=i?.map((f)=>typeof f==="string"?f:r(f));return p!==void 0&&p.some((f,u)=>f!==i?.[u])?{...n,children:p}:n}return r(e)}

// --- s (offset 176275873) ---
function s(f){if(!(f.type==="Box"||f.type==="Text"||f.type==="Link"))return f;if(f.type==="Link")r+=1;let m=r,{children:y}=f,c=y?.map((D)=>typeof D==="string"?D:s(D)),g=c!==void 0&&c.some((D,tt)=>D!==y?.[tt])?{...f,children:c}:f;if(g.type!=="Link")return g;let S=Myr(g.props.href,t);if(S===void 0)return g;n.push({ordinal:m,problem:S});let E=Iyr(g);return{type:"Text",children:c!==void 0&&c.length>0?c:E===""?[]:[E]}}let i=s(e),[p,...a]=n;if(p!==void 0)o([p,...a]);return i}

// --- r (offset 176363175) ---
function r(s){if(e.get(s)!=="engine")return"kind engine but a ref this link never pulled as an engine chunk (pass engine chunks on unchanged)";if(t.has(s))return"kind engine but a ref already passed on (pass each on once)";t.add(s);return}function n(s){if(o.has(s))return`kind tool but an id this step already used (${s})`;o.add(s);return}return{pulled:(s)=>{let i=qyr(s);if(i!==void 0)e.set(i[0],i[1])},yielded:(s,i)=>{let p=i?void 0:of(s);if(p!==void 0)return p;let a=qyr(s);if(a?.[1]==="engine")return r(a[0]);let f=rf(s);return f===void 0?void 0:n(f)}}}

// --- n (offset 176363414) ---
function n(s){if(o.has(s))return`kind tool but an id this step already used (${s})`;o.add(s);return}return{pulled:(s)=>{let i=qyr(s);if(i!==void 0)e.set(i[0],i[1])},yielded:(s,i)=>{let p=i?void 0:of(s);if(p!==void 0)return p;let a=qyr(s);if(a?.[1]==="engine")return r(a[0]);let f=rf(s);return f===void 0?void 0:n(f)}}}

// --- Board (offset 176376505) ---
function Board(props, surface) { ... })`}

// --- o (offset 176385611) ---
function o(r){let n=r.type==="VariableDeclaration"&&r.kind==="const";if(r.type==="FunctionDeclaration"&&r.id!==null)t.set(r.id.name,r);else if(n)for(let s of r.declarations){let{id:i,init:p}=s;if(i.type==="Identifier"&&(p?.type==="FunctionExpression"||p?.type==="ArrowFunctionExpression"))t.set(i.name,p)}}for(let r of e.body)if(o(r),r.type==="ExportNamedDeclaration"||r.type==="ExportDefaultDeclaration"){let s=r.declaration;if(s!==null&&s!==void 0)o(s)}return t}

// --- s (offset 176391097) ---
function s(c,k){let g=typeof c==="object"?n(c.start):c,E=r===void 0||g===void 0?void 0:r[g-1]?.trim()??"",O=E!==void 0&&E.length>Rf;return new I6n({plugin:o,file:e,line:g,excerpt:O?`${oe(E,Rf)}...`:E,construct:k})}let i=xr("tengu_quirky_wall",!0),p=[],a;try{a=FSn().parse(t,{sourceType:"module",onScope:Qf(yn,(c)=>s(n(c),`code nested too deep to scan: more than ${yn} scopes (functions, blocks, loops) open inside one another`)),onToken:i?(c)=>{let k=YRo({token:c,source:t,offset:0});if(k!==void 0)p.push(k)}:void 0})}catch(c){if(c instanceof I6n)throw c;throw c instanceof RangeError?s(void 0,`code nested too deep to scan (the parser stopped: ${c.message})`):Tt(o,e,c)}let f;try{f=XRo({text:t,tokens:p,engineParses:Zf})}catch(c){if(c instanceof RangeError)throw s(void 0,`code nested too deep to scan (the engine stopped: ${c.message})`);throw c instanceof SyntaxError||c instanceof Ue?Tt(o,e,c):s(void 0,`this build cannot ask the JavaScript engine how it reads a "/" in this file, so it cannot load it (${d(c)})`)}if(f!==-1){let c=p[f];throw s(c&&n(c.start),'a "/" that the scan reads one way and the JavaScript engine another (a division or the start of a regular expression), so the scan cannot tell what this file runs: end the statements around it with ";", and if it is a division, put the expression in parentheses')}let u=lvc(a);for(let c of u.keys())if("params"in c&&c.params.length>J6n)throw s(c,"a function with more than 1,000 parameters");let m=KH((c)=>u.get(c)),y=bL(a,m);return{file:e,program:a,names:y,consts:zf(a,y,m),parentOf:m.parentOf,climbs:m,refuse:s,lineAt:n,imports:Of(a),specifiers:Cf(a)}}

// --- t (offset 176405145) ---
function t(){if(r(e.reason))o.abort()}if(e.aborted)t();else e.addEventListener("abort",t,{once:!0});return{signal:o.signal,release:()=>e.removeEventListener("abort",t)}}

// --- m (offset 176419416) ---
function m(){s=!0,a(new Ue(t))}function f(){o=Date.now(),i=!0,n=yi.setTimeout(m,r)}let c=()=>i?Math.max(0,r-(Date.now()-o)):r;return f(),{expired:p,isExpired:()=>s,remainingMs:()=>s?0:c(),pause(){n(),r=c(),i=!1},resume:f,clear:()=>n(),rearm(){if(s)return;if(r=e,n(),i)f()}}}

// --- f (offset 176419447) ---
function f(){o=Date.now(),i=!0,n=yi.setTimeout(m,r)}let c=()=>i?Math.max(0,r-(Date.now()-o)):r;return f(),{expired:p,isExpired:()=>s,remainingMs:()=>s?0:c(),pause(){n(),r=c(),i=!1},resume:f,clear:()=>n(),rearm(){if(s)return;if(r=e,n(),i)f()}}}

// --- R (offset 176421420) ---
function R(){if(f=vAs(e8t,`did not settle within ${e8t}ms of its signal aborting`),p>0)f.pause();f.expired.catch(l.reject)}function I(){let N=w>0&&(s!=="alone"||w===p);if(g===void 0||m||N===v)return;if(N)v=!0,g.resume();else if(g.remainingMs()>0)v=!1,g.pause()}function O(){if(p++===0)u.pause(),f?.pause();I()}function E(){if(--p===0&&!m)u.resume(),f?.resume();I()}let L=$d(t,{abort:R});return{expired:Ft(Promise.race([u.expired,l.promise])),isExpired:()=>u.isExpired()||g?.isExpired()===!0,expiryText:()=>g?.isExpired()===!0?y:c,reading:()=>Object.freeze({ms:a,remainingMs:Math.min(u.remainingMs(),i())}),hasGraceExpired:()=>f?.isExpired()??!1,pause:O,resume:E,pauseForOp(N){w+=n?.has(N)?0:1,O()},resumeFromOp(N){w-=n?.has(N)?0:1,E()},opCutOf:(N)=>m||k===void 0||n?.has(N)?void 0:k.signal,opHeldPastMs:()=>g?.isExpired()===!0?o:void 0,clear(){m=!0,u.clear(),g?.clear(),f?.clear(),L()},rearm(){if(!m)u.rearm()}}}

// --- I (offset 176421543) ---
function I(){let N=w>0&&(s!=="alone"||w===p);if(g===void 0||m||N===v)return;if(N)v=!0,g.resume();else if(g.remainingMs()>0)v=!1,g.pause()}function O(){if(p++===0)u.pause(),f?.pause();I()}function E(){if(--p===0&&!m)u.resume(),f?.resume();I()}let L=$d(t,{abort:R});return{expired:Ft(Promise.race([u.expired,l.promise])),isExpired:()=>u.isExpired()||g?.isExpired()===!0,expiryText:()=>g?.isExpired()===!0?y:c,reading:()=>Object.freeze({ms:a,remainingMs:Math.min(u.remainingMs(),i())}),hasGraceExpired:()=>f?.isExpired()??!1,pause:O,resume:E,pauseForOp(N){w+=n?.has(N)?0:1,O()},resumeFromOp(N){w-=n?.has(N)?0:1,E()},opCutOf:(N)=>m||k===void 0||n?.has(N)?void 0:k.signal,opHeldPastMs:()=>g?.isExpired()===!0?o:void 0,clear(){m=!0,u.clear(),g?.clear(),f?.clear(),L()},rearm(){if(!m)u.rearm()}}}

// --- O (offset 176421681) ---
function O(){if(p++===0)u.pause(),f?.pause();I()}function E(){if(--p===0&&!m)u.resume(),f?.resume();I()}let L=$d(t,{abort:R});return{expired:Ft(Promise.race([u.expired,l.promise])),isExpired:()=>u.isExpired()||g?.isExpired()===!0,expiryText:()=>g?.isExpired()===!0?y:c,reading:()=>Object.freeze({ms:a,remainingMs:Math.min(u.remainingMs(),i())}),hasGraceExpired:()=>f?.isExpired()??!1,pause:O,resume:E,pauseForOp(N){w+=n?.has(N)?0:1,O()},resumeFromOp(N){w-=n?.has(N)?0:1,E()},opCutOf:(N)=>m||k===void 0||n?.has(N)?void 0:k.signal,opHeldPastMs:()=>g?.isExpired()===!0?o:void 0,clear(){m=!0,u.clear(),g?.clear(),f?.clear(),L()},rearm(){if(!m)u.rearm()}}}

// --- E (offset 176421730) ---
function E(){if(--p===0&&!m)u.resume(),f?.resume();I()}let L=$d(t,{abort:R});return{expired:Ft(Promise.race([u.expired,l.promise])),isExpired:()=>u.isExpired()||g?.isExpired()===!0,expiryText:()=>g?.isExpired()===!0?y:c,reading:()=>Object.freeze({ms:a,remainingMs:Math.min(u.remainingMs(),i())}),hasGraceExpired:()=>f?.isExpired()??!1,pause:O,resume:E,pauseForOp(N){w+=n?.has(N)?0:1,O()},resumeFromOp(N){w-=n?.has(N)?0:1,E()},opCutOf:(N)=>m||k===void 0||n?.has(N)?void 0:k.signal,opHeldPastMs:()=>g?.isExpired()===!0?o:void 0,clear(){m=!0,u.clear(),g?.clear(),f?.clear(),L()},rearm(){if(!m)u.rearm()}}}

// --- f (offset 176431227) ---
function f(u,l,g=p){let k=r.raiseArgument?.(u)??u;if(i.pendingDownstream++===0)n.pause(),i.beneathSince=performance.now();let w=new AbortController,v=$d(s,w),R=$d(l,w),I=gt(a.seal);if(!s.aborted)a.beneath=I;let O=t(k,w.signal,{run:I,floors:g}).then((E)=>{let L=r.carry===void 0?E:r.carry(E,k,o,e);return i.belowRejected=void 0,i.fromBelow=[...i.fromBelow,L],L},(E)=>{throw i.belowRejected={error:E},E});i.inFlight=O;try{return await O}finally{v(),R(),Ar(i,n)}}function c(u){let l=Qe({handler:e,site:r,e:o},u);if(i.settled)throw Ao(e.name);return l}let y=(u)=>Oo(p,u,{plugin:e.name,tier:m});return{runBelow:f,call:async(u,l,g)=>f(c(u),l,g),to:async(u,l)=>f(c(u),void 0,y(l)),replay:async(u,l,g)=>i.inFlight??f(Qe({handler:e,site:r,e:o},u),l,g),replayTo:async(u,l)=>i.inFlight??f(Qe({handler:e,site:r,e:o},u),void 0,y(l))}}

// --- c (offset 176431687) ---
function c(u){let l=Qe({handler:e,site:r,e:o},u);if(i.settled)throw Ao(e.name);return l}let y=(u)=>Oo(p,u,{plugin:e.name,tier:m});return{runBelow:f,call:async(u,l,g)=>f(c(u),l,g),to:async(u,l)=>f(c(u),void 0,y(l)),replay:async(u,l,g)=>i.inFlight??f(Qe({handler:e,site:r,e:o},u),l,g),replayTo:async(u,l)=>i.inFlight??f(Qe({handler:e,site:r,e:o},u),void 0,y(l))}}

// --- ge (offset 176437559) ---
function ge(z){return Pu().log(`${e.name}: its next() rejected below it (${o.event}); the rejection passes up`),z}function se(z){let K=$l(z,"held to the site's rule, if any; what the rule does not read goes on as it came"),Y=o.settle,ee=Qae(e)||Y===void 0;try{let X=ee?K:Y(K),Q=Qae(e)?X:o.restoreResult?.(X,E.fromBelow,m,e)??X,Z=Qae(e)||p?Q:o.stripResult?.(Q,E.fromBelow,e)??Q,ce=e.isHop===!0&&e.isApart!==!0&&o.checkHop!==void 0,ie=Qae(e)?void 0:ce?o.checkHop?.(Z,m):o.check?.(Z,m,E.fromBelow),ye=ie===void 0&&!Qae(e)&&e.isHop!==!0;if(ye)uSn(e.name,o.event,o.measure?.(Z,m,E.fromBelow));if(ye&&o.isLateRefusal?.(Z,E.fromBelow)===!0)Pu().log(`${e.name}: ${o.event} hook refused after its next() was answered: what ran beneath it is not undone`,"warn");let he=ie===void 0&&e.isApart===!0?o.keptResult?.(Z,m,E.fromBelow)?.kept:void 0;return{settled:ye?zr({handler:e,site:o,e:m,fromBelow:E.fromBelow},Z):he??Z,problem:ie}}catch(X){let re=`a result the site cannot read (${pe(X)})`;return{settled:K,problem:re}}}function Oe(z){let K=rNi(z),Y=E.inFlight!==void 0,ee=Y?K?.afterNext:K?.answer,X=ee===void 0?void 0:se(ee),Q=Y&&K?.isWithholding===!0;if(K?.isNoted===!0)e.withheld?.();return X?.problem===void 0&&X!==void 0?{settled:X.settled,effect:Q?Ho:So}:void 0}let xe,me,Ee="rejected",ke=!1,ue,Se,Ae=e.isApart===!0?Promise.withResolvers():void 0;try{ue=sit.run(M,()=>e.run(y,le,{call:ne,floors:w,cutAt:s,handedUp:Ae?.promise,seal:v}));let K=M.expired===void 0?await ue:await Promise.race([ue,M.expired]);if(K===void 0)throw Se="no result",new Ue("returned no result");let{settled:Y,problem:ee}=se(K);if(ee!==void 0)throw Se=ee,new Ue(`returned ${ee}`);xe=Y,me=Y,Ee=dwt(K,E.fromBelow.at(-1))?"passed":"returned",ke=E.inFlight===void 0&&!Qae(e)&&e.isHop!==!0}catch(z){if(M.holdsKey=!1,F0t(z,g))throw iit(g,z);let K=M.isExpired(),Y=K?void 0:E.belowRejected;if(Y!==void 0&&e.catch===void 0)throw ge(Y.error);let ee=Ze(e,pe(z));if(E.settled=!0,K&&ue!==void 0)N.abort(new Ue(`${e.name}: ${M.expiryText()}`)),_o(ue,e,o);let X=E.inFlight!==void 0,Q=!K&&rNi(z)?.isCaught===!0,re=K||Q?void 0:Oe(z),ce=g.aborted||re!==void 0?{answer:void 0,problem:void 0,thrown:void 0}:await hf({handler:e,e:y,signal:g,state:E,handle:de,site:o,origin:i,run:k,cutAt:s,kind:K?"timeout":"throw",error:z}),ie=ce.answer===void 0?void 0:se(ce.answer),ye=ie!==void 0&&ie.problem===void 0,Me=Q&&g.aborted?z:ce.thrown,he=re??(ye?void 0:Oe(Me));if(he!==void 0)Io({error:z,handler:e,site:o,effect:he.effect,cause:{expiredMs:void 0,lingeredMs:void 0,shape:Se,caught:Vr(ce.problem,ie?.problem)}}),xe=he.settled,me=he.settled;else if(ye)Pu().log(Ir(e.name,z,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:ee,effect:bpl,hasOverrun:!1}),xe=ie.settled,me=ie.settled,Ee="caught";else if(Y===void 0){let Te=X&&g.aborted&&_Oe(g,Eac)!==!0;if(Io({error:z,handler:e,site:o,effect:Te?Wt:X?Cr:kpl,cause:{expiredMs:K?M.opHeldPastMs()??U:void 0,lingeredMs:M.hasGraceExpired()?e8t:void 0,shape:Se,refusedSubject:o.refusedSubject?.(m),caught:Vr(ce.problem,ie?.problem)}}),Te)throw iit(g);if(E.inFlight===void 0&&a)throw z;xe=await(E.inFlight??we(m)),me=X?xe:void 0,Ee=K?"expired":X?"kept":"skipped"}else throw ge(Y.error)}finally{E.settled=!0,Ae?.resolve(me),M.holdsKey=!1,M.clear(),P(),A();let z=performance.now(),K=z-O-E.beneathMs-(E.pendingDownstream>0?z-E.beneathSince:0);if(tt(k,{index:t,plugin:e.isCore===!0?Ff:e.name,...e.plugins&&{plugins:e.plugins},tier:R,event:o.event,outcome:Ee,ms:K,received:m,returned:me}),me!==void 0)Pu().handedOn(J,me,E.fromBelow);if(ke)gr({plugin:e.name,tier:R,event:o.event,ms:K});if(E.pendingDownstream>0)L.abort(new l$e(`${e.name} settled the call`))}return xe}

// --- se (offset 176437673) ---
function se(z){let K=$l(z,"held to the site's rule, if any; what the rule does not read goes on as it came"),Y=o.settle,ee=Qae(e)||Y===void 0;try{let X=ee?K:Y(K),Q=Qae(e)?X:o.restoreResult?.(X,E.fromBelow,m,e)??X,Z=Qae(e)||p?Q:o.stripResult?.(Q,E.fromBelow,e)??Q,ce=e.isHop===!0&&e.isApart!==!0&&o.checkHop!==void 0,ie=Qae(e)?void 0:ce?o.checkHop?.(Z,m):o.check?.(Z,m,E.fromBelow),ye=ie===void 0&&!Qae(e)&&e.isHop!==!0;if(ye)uSn(e.name,o.event,o.measure?.(Z,m,E.fromBelow));if(ye&&o.isLateRefusal?.(Z,E.fromBelow)===!0)Pu().log(`${e.name}: ${o.event} hook refused after its next() was answered: what ran beneath it is not undone`,"warn");let he=ie===void 0&&e.isApart===!0?o.keptResult?.(Z,m,E.fromBelow)?.kept:void 0;return{settled:ye?zr({handler:e,site:o,e:m,fromBelow:E.fromBelow},Z):he??Z,problem:ie}}catch(X){let re=`a result the site cannot read (${pe(X)})`;return{settled:K,problem:re}}}function Oe(z){let K=rNi(z),Y=E.inFlight!==void 0,ee=Y?K?.afterNext:K?.answer,X=ee===void 0?void 0:se(ee),Q=Y&&K?.isWithholding===!0;if(K?.isNoted===!0)e.withheld?.();return X?.problem===void 0&&X!==void 0?{settled:X.settled,effect:Q?Ho:So}:void 0}let xe,me,Ee="rejected",ke=!1,ue,Se,Ae=e.isApart===!0?Promise.withResolvers():void 0;try{ue=sit.run(M,()=>e.run(y,le,{call:ne,floors:w,cutAt:s,handedUp:Ae?.promise,seal:v}));let K=M.expired===void 0?await ue:await Promise.race([ue,M.expired]);if(K===void 0)throw Se="no result",new Ue("returned no result");let{settled:Y,problem:ee}=se(K);if(ee!==void 0)throw Se=ee,new Ue(`returned ${ee}`);xe=Y,me=Y,Ee=dwt(K,E.fromBelow.at(-1))?"passed":"returned",ke=E.inFlight===void 0&&!Qae(e)&&e.isHop!==!0}catch(z){if(M.holdsKey=!1,F0t(z,g))throw iit(g,z);let K=M.isExpired(),Y=K?void 0:E.belowRejected;if(Y!==void 0&&e.catch===void 0)throw ge(Y.error);let ee=Ze(e,pe(z));if(E.settled=!0,K&&ue!==void 0)N.abort(new Ue(`${e.name}: ${M.expiryText()}`)),_o(ue,e,o);let X=E.inFlight!==void 0,Q=!K&&rNi(z)?.isCaught===!0,re=K||Q?void 0:Oe(z),ce=g.aborted||re!==void 0?{answer:void 0,problem:void 0,thrown:void 0}:await hf({handler:e,e:y,signal:g,state:E,handle:de,site:o,origin:i,run:k,cutAt:s,kind:K?"timeout":"throw",error:z}),ie=ce.answer===void 0?void 0:se(ce.answer),ye=ie!==void 0&&ie.problem===void 0,Me=Q&&g.aborted?z:ce.thrown,he=re??(ye?void 0:Oe(Me));if(he!==void 0)Io({error:z,handler:e,site:o,effect:he.effect,cause:{expiredMs:void 0,lingeredMs:void 0,shape:Se,caught:Vr(ce.problem,ie?.problem)}}),xe=he.settled,me=he.settled;else if(ye)Pu().log(Ir(e.name,z,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:ee,effect:bpl,hasOverrun:!1}),xe=ie.settled,me=ie.settled,Ee="caught";else if(Y===void 0){let Te=X&&g.aborted&&_Oe(g,Eac)!==!0;if(Io({error:z,handler:e,site:o,effect:Te?Wt:X?Cr:kpl,cause:{expiredMs:K?M.opHeldPastMs()??U:void 0,lingeredMs:M.hasGraceExpired()?e8t:void 0,shape:Se,refusedSubject:o.refusedSubject?.(m),caught:Vr(ce.problem,ie?.problem)}}),Te)throw iit(g);if(E.inFlight===void 0&&a)throw z;xe=await(E.inFlight??we(m)),me=X?xe:void 0,Ee=K?"expired":X?"kept":"skipped"}else throw ge(Y.error)}finally{E.settled=!0,Ae?.resolve(me),M.holdsKey=!1,M.clear(),P(),A();let z=performance.now(),K=z-O-E.beneathMs-(E.pendingDownstream>0?z-E.beneathSince:0);if(tt(k,{index:t,plugin:e.isCore===!0?Ff:e.name,...e.plugins&&{plugins:e.plugins},tier:R,event:o.event,outcome:Ee,ms:K,received:m,returned:me}),me!==void 0)Pu().handedOn(J,me,E.fromBelow);if(ke)gr({plugin:e.name,tier:R,event:o.event,ms:K});if(E.pendingDownstream>0)L.abort(new l$e(`${e.name} settled the call`))}return xe}

// --- Oe (offset 176438567) ---
function Oe(z){let K=rNi(z),Y=E.inFlight!==void 0,ee=Y?K?.afterNext:K?.answer,X=ee===void 0?void 0:se(ee),Q=Y&&K?.isWithholding===!0;if(K?.isNoted===!0)e.withheld?.();return X?.problem===void 0&&X!==void 0?{settled:X.settled,effect:Q?Ho:So}:void 0}let xe,me,Ee="rejected",ke=!1,ue,Se,Ae=e.isApart===!0?Promise.withResolvers():void 0;try{ue=sit.run(M,()=>e.run(y,le,{call:ne,floors:w,cutAt:s,handedUp:Ae?.promise,seal:v}));let K=M.expired===void 0?await ue:await Promise.race([ue,M.expired]);if(K===void 0)throw Se="no result",new Ue("returned no result");let{settled:Y,problem:ee}=se(K);if(ee!==void 0)throw Se=ee,new Ue(`returned ${ee}`);xe=Y,me=Y,Ee=dwt(K,E.fromBelow.at(-1))?"passed":"returned",ke=E.inFlight===void 0&&!Qae(e)&&e.isHop!==!0}catch(z){if(M.holdsKey=!1,F0t(z,g))throw iit(g,z);let K=M.isExpired(),Y=K?void 0:E.belowRejected;if(Y!==void 0&&e.catch===void 0)throw ge(Y.error);let ee=Ze(e,pe(z));if(E.settled=!0,K&&ue!==void 0)N.abort(new Ue(`${e.name}: ${M.expiryText()}`)),_o(ue,e,o);let X=E.inFlight!==void 0,Q=!K&&rNi(z)?.isCaught===!0,re=K||Q?void 0:Oe(z),ce=g.aborted||re!==void 0?{answer:void 0,problem:void 0,thrown:void 0}:await hf({handler:e,e:y,signal:g,state:E,handle:de,site:o,origin:i,run:k,cutAt:s,kind:K?"timeout":"throw",error:z}),ie=ce.answer===void 0?void 0:se(ce.answer),ye=ie!==void 0&&ie.problem===void 0,Me=Q&&g.aborted?z:ce.thrown,he=re??(ye?void 0:Oe(Me));if(he!==void 0)Io({error:z,handler:e,site:o,effect:he.effect,cause:{expiredMs:void 0,lingeredMs:void 0,shape:Se,caught:Vr(ce.problem,ie?.problem)}}),xe=he.settled,me=he.settled;else if(ye)Pu().log(Ir(e.name,z,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:ee,effect:bpl,hasOverrun:!1}),xe=ie.settled,me=ie.settled,Ee="caught";else if(Y===void 0){let Te=X&&g.aborted&&_Oe(g,Eac)!==!0;if(Io({error:z,handler:e,site:o,effect:Te?Wt:X?Cr:kpl,cause:{expiredMs:K?M.opHeldPastMs()??U:void 0,lingeredMs:M.hasGraceExpired()?e8t:void 0,shape:Se,refusedSubject:o.refusedSubject?.(m),caught:Vr(ce.problem,ie?.problem)}}),Te)throw iit(g);if(E.inFlight===void 0&&a)throw z;xe=await(E.inFlight??we(m)),me=X?xe:void 0,Ee=K?"expired":X?"kept":"skipped"}else throw ge(Y.error)}finally{E.settled=!0,Ae?.resolve(me),M.holdsKey=!1,M.clear(),P(),A();let z=performance.now(),K=z-O-E.beneathMs-(E.pendingDownstream>0?z-E.beneathSince:0);if(tt(k,{index:t,plugin:e.isCore===!0?Ff:e.name,...e.plugins&&{plugins:e.plugins},tier:R,event:o.event,outcome:Ee,ms:K,received:m,returned:me}),me!==void 0)Pu().handedOn(J,me,E.fromBelow);if(ke)gr({plugin:e.name,tier:R,event:o.event,ms:K});if(E.pendingDownstream>0)L.abort(new l$e(`${e.name} settled the call`))}return xe}

// --- o (offset 176444810) ---
function o(){try{return await e.next()}catch(n){throw r=!0,n}}try{while(!0){let n=await o();if(n.done===!0)return r=!0,n.value;t(n.value),yield n.value}}finally{if(!r)await e.return?.(void 0)}}

// --- f (offset 176445308) ---
function f(){let u=p??e.next();p=u;try{return await r(()=>u)}catch(l){throw s.done=!0,s.threw??={error:l},l}finally{if(p===u)p=void 0}}function c(){if(s.threw!==void 0)throw s.threw.error;return s.result}function y(u="link"){i+=1;let l=i;a=l;let g=()=>a!==l||u==="hook"&&s.revoked;function k(w){if(m??=w,u==="hook")throw Ao(t);return s.result}return async function*(){while(!0){if(g())return k(void 0);let w;if(m!==void 0)w=m,m=void 0;else if(s.done)return c();else{if(w=await f(),g())return k(w);if(m===w)m=void 0}if(w.done===!0)return s.done=!0,s.result=o(w.value),s.result;n(w.value),yield w.value}}()}return{source:e,progress:s,readOn:y}}

// --- c (offset 176445443) ---
function c(){if(s.threw!==void 0)throw s.threw.error;return s.result}function y(u="link"){i+=1;let l=i;a=l;let g=()=>a!==l||u==="hook"&&s.revoked;function k(w){if(m??=w,u==="hook")throw Ao(t);return s.result}return async function*(){while(!0){if(g())return k(void 0);let w;if(m!==void 0)w=m,m=void 0;else if(s.done)return c();else{if(w=await f(),g())return k(w);if(m===w)m=void 0}if(w.done===!0)return s.done=!0,s.result=o(w.value),s.result;n(w.value),yield w.value}}()}return{source:e,progress:s,readOn:y}}

// --- y (offset 176445512) ---
function y(u="link"){i+=1;let l=i;a=l;let g=()=>a!==l||u==="hook"&&s.revoked;function k(w){if(m??=w,u==="hook")throw Ao(t);return s.result}return async function*(){while(!0){if(g())return k(void 0);let w;if(m!==void 0)w=m,m=void 0;else if(s.done)return c();else{if(w=await f(),g())return k(w);if(m===w)m=void 0}if(w.done===!0)return s.done=!0,s.result=o(w.value),s.result;n(w.value),yield w.value}}()}return{source:e,progress:s,readOn:y}}

// --- k (offset 176445589) ---
function k(w){if(m??=w,u==="hook")throw Ao(t);return s.result}return async function*(){while(!0){if(g())return k(void 0);let w;if(m!==void 0)w=m,m=void 0;else if(s.done)return c();else{if(w=await f(),g())return k(w);if(m===w)m=void 0}if(w.done===!0)return s.done=!0,s.result=o(w.value),s.result;n(w.value),yield w.value}}()}

// --- n (offset 176445991) ---
function n(){if(t++===0)r=performance.now(),e.resume()}function s(){if(--t===0)o+=performance.now()-r,e.pause()}return{async own(i){n();try{return await sit.run(e,i)}finally{s()}},async away(i){if(!(t>0))return i();s();try{return await i()}finally{n()}},ms:()=>t>0?o+(performance.now()-r):o}}

// --- s (offset 176446046) ---
function s(){if(--t===0)o+=performance.now()-r,e.pause()}return{async own(i){n();try{return await sit.run(e,i)}finally{s()}},async away(i){if(!(t>0))return i();s();try{return await i()}finally{n()}},ms:()=>t>0?o+(performance.now()-r):o}}

// --- ce (offset 176447100) ---
function ce(H){let x=new AbortController,h=async()=>M>0||re==="suspended"||new Promise((T)=>J.push(T));return OAs.set(H,{lenders:we,unread:se,over:x.signal,idle:h}),$d(v.signal,x),()=>void(OAs.delete(H)&&x.abort(H))}function ie(){if(ue.length>0)Pu().handedOn(ke,[],ue);ue=[]}function ye(H){return Pu().log(`${e.name}: its next() stream rejected below it (${o.event}); the rejection passes up`),H}function Me(H,x,h){let T=o.raiseArgument?.(H)??H;Pu().handedOn(ke,T);let j=new AbortController;$d(v.signal,j),$d(x,j);let B=gt(f.seal);if(!v.signal.aborted)f.beneath=B;let{carry:D}=o,fe=void 0,q={run:B,floors:h},te=en({source:r(T,j.signal,q),name:e.name,away:ne,carry:(G)=>D===void 0?G:D(G,T,a,e),onChunk:(G)=>{if(typeof G==="object"&&G!==null)xe.add(G);ie(),ue=Se?[]:[G],Ee?.pulled(G),E()}});return V.push(te),le.set(te,H),te}let he=(H)=>c5(async function*(){try{return yield*H.readOn("hook")}finally{if(!H.progress.done)H.progress.closed=!0}}),Te=(H,x,h=c)=>{let T=Qe({handler:e,site:o,e:a},H);if(Ae)throw Ao(e.name);return Ot(),he(Me(T,x,h))};function Ot(){for(let H of V)if(H.progress.closed&&!H.progress.done)H.progress.done=!0,dit(H.source),ge(H)}let St=(H)=>Oo(c,H,{plugin:e.name,tier:u}),ho=JLi({call:Te,to:(H,...x)=>Te(H,void 0,St(x)),signal:k.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>O.reading()});function At(H){let x=$l(H,"held to the site's rule, where it has one; a result with a problem is not used"),h=o.settle,T=me||h===void 0;try{let j=T?x:h(x),B=me?void 0:o.check?.(j,a,V.flatMap((D)=>D.progress.done?[D.progress.result]:[]));return{settled:j,problem:B}}catch(j){let D=`a result the site cannot read (${pe(j)})`;return{settled:x,problem:D}}}function pt(H){let x=$l(H,"held to the site's rule, where it has one; a problem throws"),h=typeof x==="object"&&x!==null&&xe.has(x),T=Ee?.yielded(x,h);if(T!==void 0)throw X=`a chunk with ${T}`,new Ue(`yielded a chunk with ${T}`);let j=Ee?.restated?.(x)??x;return Pu().handedOn(ke,j,ue),ue=[],j}function Ht(H){let x=V.at(-1);if(H===void 0){if(x?.progress.done===!0)return Y="passed",x.progress.result;throw X="no result",new Ue("returned no result (and read no next() stream to its end)")}let{settled:h,problem:T}=At(H);if(T!==void 0)throw X=T,new Ue(`returned ${T}`);return Y=V.some((B)=>B.progress.done&&dwt(B.progress.result,H))?"passed":"returned",z=V.length===0&&!me&&e.isHop!==!0,h}function ft(){let H=V.at(-1);return H!==void 0&&H.progress.threw===void 0?H:void 0}function Rt(H){let x=p.aborted?void 0:ft();if(V.forEach((h)=>ge(h,h===x?H:void 0)),x!==void 0)le.set(x,H)}async function*mt(H,x){let h=e.catch;if(h===void 0||p.aborted)return{answered:!1,problem:void 0};let T=Ct(qe,p),j=$o(T),B=$Ro(T.expired);U=j;let D=new AbortController,fe=$d(p,D);Oe=ce(D.signal);let q=V.at(-1)?.progress.threw,te,G=(He,Re,Eo=c)=>{let Pt=Qe({handler:e,site:o,e:a},He);if(te!==void 0)return te;return Rt(Pt),te=c5((ft()??Me(Pt,Re,Eo)).readOn()),te},ze=JLi({call:G,to:(He,...Re)=>G(He,void 0,St(Re)),signal:D.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>T.reading(),caught:{error:Qr(x,H,q?.error),called:V.length>0}}),Ge,wo=!1;try{Ge=await j.own(()=>B(Promise.resolve(h(g,ze,{open:G,floors:c})))),wo=!0;while(!0){let He=Ge,Re=await j.own(()=>B(He.next()));if(Re.done===!0){if(wo=!1,Re.value===void 0)return{answered:!1,problem:void 0};let{settled:Pt,problem:lr}=At(Re.value);if(lr===void 0)return{answered:!0,result:Pt};return{answered:!1,problem:`its .catch returned ${lr}`}}let Eo=pt(Re.value);Z(),yield Eo}}catch(He){if(F0t(He,p))throw iit(p,He);return{answered:!1,problem:`its .catch ${T.isExpired()?`ran past its ${qe}ms grace`:`threw ${Gt(He)}`}`}}finally{if(U=P,T.clear(),fe(),Oe(),wo&&Ge!==void 0)D.abort(new Ue(`${e.name}: .catch left`)),dit(Ge)}}async function*ct(H){let x=O.isExpired(),h=Ze(e,pe(H)),T=x?void 0:V.at(-1)?.progress.threw;if(T!==void 0&&e.catch===void 0)throw ye(T.error);Ae=!0,Oe();for(let G of V)G.progress.revoked=!0;if(Q!==void 0&&re!=="done"){let G=Q;if(x)k.abort(new Ue(`${e.name}: ${O.expiryText()}`)),_o(Promise.resolve().then(()=>G.return(void 0)).catch(()=>{return}),e,o);else await dit(G);re="done"}let j=yield*mt(H,x);if(j.answered)return Pu().log(Ir(e.name,H,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:h,effect:bpl,hasOverrun:!1}),Y="caught",j.result;if(Se=!0,Rt(a),T!==void 0)throw ye(T.error);let B=ft(),D=B?.progress.done===!0,fe=K>0||B!==void 0,q=V.length>0&&p.aborted&&_Oe(p,Eac)!==!0,te=q?Wt:D?Cr:fe?xp:kpl;if(Io({error:H,handler:e,site:o,effect:te,cause:{expiredMs:x?I:void 0,lingeredMs:O.hasGraceExpired()?e8t:void 0,shape:X,caught:j.problem}}),q)throw iit(p);if(B?.progress.done===!0)return Y=x?"expired":"kept",B.progress.result;if(B!==void 0)return Y=x?"expired":"kept",yield*B_e(B.readOn(),Z);if(i)throw H;return Y=x?"expired":"skipped",yield*B_e(Me(a,void 0,c).readOn(),Z)}try{try{if(re="running",Q=await A(()=>L(Promise.resolve(e.run(g,ho,{open:Te,floors:c,seal:y})))),!(typeof Q==="object"&&Q!==null&&typeof Q.next==="function"))throw re="done",X="no stream",new Ue("returned no stream: a hook on a streaming event is an async generator, async function* ($, e, next) {}");while(!0){re="running",E();let x=Q,h=await A(()=>L(x.next())).catch((j)=>{if(!O.isExpired())re="done";throw j});if(h.done===!0)return re="done",ee=Ht(h.value),ee;re="suspended";let T=pt(h.value);Z(),yield T}}catch(H){if(F0t(H,p))throw iit(p,H);return ee=yield*ct(H),ee}}finally{if(Ae=!0,Oe(),ie(),ee!==void 0){let h=V.map((T)=>T.progress.result);Pu().handedOn(ke,ee,h.filter(Boolean))}if(O.clear(),w(),Q!==void 0&&re==="suspended")await dit(Q);if(V.some((h)=>!h.progress.done))v.abort(new l$e(`${e.name} settled the call`));for(let h of V)if(!h.progress.done)h.progress.done=!0,await dit(h.source);ge(),R();let x=N();if(tt(f,{index:t,plugin:e.isCore===!0?Ff:e.name,tier:u,event:o.event,outcome:Y,ms:x,chunks:K,received:a,returned:ee}),z)gr({plugin:e.name,tier:u,event:o.event,ms:x})}}

// --- ie (offset 176447316) ---
function ie(){if(ue.length>0)Pu().handedOn(ke,[],ue);ue=[]}function ye(H){return Pu().log(`${e.name}: its next() stream rejected below it (${o.event}); the rejection passes up`),H}function Me(H,x,h){let T=o.raiseArgument?.(H)??H;Pu().handedOn(ke,T);let j=new AbortController;$d(v.signal,j),$d(x,j);let B=gt(f.seal);if(!v.signal.aborted)f.beneath=B;let{carry:D}=o,fe=void 0,q={run:B,floors:h},te=en({source:r(T,j.signal,q),name:e.name,away:ne,carry:(G)=>D===void 0?G:D(G,T,a,e),onChunk:(G)=>{if(typeof G==="object"&&G!==null)xe.add(G);ie(),ue=Se?[]:[G],Ee?.pulled(G),E()}});return V.push(te),le.set(te,H),te}let he=(H)=>c5(async function*(){try{return yield*H.readOn("hook")}finally{if(!H.progress.done)H.progress.closed=!0}}),Te=(H,x,h=c)=>{let T=Qe({handler:e,site:o,e:a},H);if(Ae)throw Ao(e.name);return Ot(),he(Me(T,x,h))};function Ot(){for(let H of V)if(H.progress.closed&&!H.progress.done)H.progress.done=!0,dit(H.source),ge(H)}let St=(H)=>Oo(c,H,{plugin:e.name,tier:u}),ho=JLi({call:Te,to:(H,...x)=>Te(H,void 0,St(x)),signal:k.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>O.reading()});function At(H){let x=$l(H,"held to the site's rule, where it has one; a result with a problem is not used"),h=o.settle,T=me||h===void 0;try{let j=T?x:h(x),B=me?void 0:o.check?.(j,a,V.flatMap((D)=>D.progress.done?[D.progress.result]:[]));return{settled:j,problem:B}}catch(j){let D=`a result the site cannot read (${pe(j)})`;return{settled:x,problem:D}}}function pt(H){let x=$l(H,"held to the site's rule, where it has one; a problem throws"),h=typeof x==="object"&&x!==null&&xe.has(x),T=Ee?.yielded(x,h);if(T!==void 0)throw X=`a chunk with ${T}`,new Ue(`yielded a chunk with ${T}`);let j=Ee?.restated?.(x)??x;return Pu().handedOn(ke,j,ue),ue=[],j}function Ht(H){let x=V.at(-1);if(H===void 0){if(x?.progress.done===!0)return Y="passed",x.progress.result;throw X="no result",new Ue("returned no result (and read no next() stream to its end)")}let{settled:h,problem:T}=At(H);if(T!==void 0)throw X=T,new Ue(`returned ${T}`);return Y=V.some((B)=>B.progress.done&&dwt(B.progress.result,H))?"passed":"returned",z=V.length===0&&!me&&e.isHop!==!0,h}function ft(){let H=V.at(-1);return H!==void 0&&H.progress.threw===void 0?H:void 0}function Rt(H){let x=p.aborted?void 0:ft();if(V.forEach((h)=>ge(h,h===x?H:void 0)),x!==void 0)le.set(x,H)}async function*mt(H,x){let h=e.catch;if(h===void 0||p.aborted)return{answered:!1,problem:void 0};let T=Ct(qe,p),j=$o(T),B=$Ro(T.expired);U=j;let D=new AbortController,fe=$d(p,D);Oe=ce(D.signal);let q=V.at(-1)?.progress.threw,te,G=(He,Re,Eo=c)=>{let Pt=Qe({handler:e,site:o,e:a},He);if(te!==void 0)return te;return Rt(Pt),te=c5((ft()??Me(Pt,Re,Eo)).readOn()),te},ze=JLi({call:G,to:(He,...Re)=>G(He,void 0,St(Re)),signal:D.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>T.reading(),caught:{error:Qr(x,H,q?.error),called:V.length>0}}),Ge,wo=!1;try{Ge=await j.own(()=>B(Promise.resolve(h(g,ze,{open:G,floors:c})))),wo=!0;while(!0){let He=Ge,Re=await j.own(()=>B(He.next()));if(Re.done===!0){if(wo=!1,Re.value===void 0)return{answered:!1,problem:void 0};let{settled:Pt,problem:lr}=At(Re.value);if(lr===void 0)return{answered:!0,result:Pt};return{answered:!1,problem:`its .catch returned ${lr}`}}let Eo=pt(Re.value);Z(),yield Eo}}catch(He){if(F0t(He,p))throw iit(p,He);return{answered:!1,problem:`its .catch ${T.isExpired()?`ran past its ${qe}ms grace`:`threw ${Gt(He)}`}`}}finally{if(U=P,T.clear(),fe(),Oe(),wo&&Ge!==void 0)D.abort(new Ue(`${e.name}: .catch left`)),dit(Ge)}}async function*ct(H){let x=O.isExpired(),h=Ze(e,pe(H)),T=x?void 0:V.at(-1)?.progress.threw;if(T!==void 0&&e.catch===void 0)throw ye(T.error);Ae=!0,Oe();for(let G of V)G.progress.revoked=!0;if(Q!==void 0&&re!=="done"){let G=Q;if(x)k.abort(new Ue(`${e.name}: ${O.expiryText()}`)),_o(Promise.resolve().then(()=>G.return(void 0)).catch(()=>{return}),e,o);else await dit(G);re="done"}let j=yield*mt(H,x);if(j.answered)return Pu().log(Ir(e.name,H,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:h,effect:bpl,hasOverrun:!1}),Y="caught",j.result;if(Se=!0,Rt(a),T!==void 0)throw ye(T.error);let B=ft(),D=B?.progress.done===!0,fe=K>0||B!==void 0,q=V.length>0&&p.aborted&&_Oe(p,Eac)!==!0,te=q?Wt:D?Cr:fe?xp:kpl;if(Io({error:H,handler:e,site:o,effect:te,cause:{expiredMs:x?I:void 0,lingeredMs:O.hasGraceExpired()?e8t:void 0,shape:X,caught:j.problem}}),q)throw iit(p);if(B?.progress.done===!0)return Y=x?"expired":"kept",B.progress.result;if(B!==void 0)return Y=x?"expired":"kept",yield*B_e(B.readOn(),Z);if(i)throw H;return Y=x?"expired":"skipped",yield*B_e(Me(a,void 0,c).readOn(),Z)}try{try{if(re="running",Q=await A(()=>L(Promise.resolve(e.run(g,ho,{open:Te,floors:c,seal:y})))),!(typeof Q==="object"&&Q!==null&&typeof Q.next==="function"))throw re="done",X="no stream",new Ue("returned no stream: a hook on a streaming event is an async generator, async function* ($, e, next) {}");while(!0){re="running",E();let x=Q,h=await A(()=>L(x.next())).catch((j)=>{if(!O.isExpired())re="done";throw j});if(h.done===!0)return re="done",ee=Ht(h.value),ee;re="suspended";let T=pt(h.value);Z(),yield T}}catch(H){if(F0t(H,p))throw iit(p,H);return ee=yield*ct(H),ee}}finally{if(Ae=!0,Oe(),ie(),ee!==void 0){let h=V.map((T)=>T.progress.result);Pu().handedOn(ke,ee,h.filter(Boolean))}if(O.clear(),w(),Q!==void 0&&re==="suspended")await dit(Q);if(V.some((h)=>!h.progress.done))v.abort(new l$e(`${e.name} settled the call`));for(let h of V)if(!h.progress.done)h.progress.done=!0,await dit(h.source);ge(),R();let x=N();if(tt(f,{index:t,plugin:e.isCore===!0?Ff:e.name,tier:u,event:o.event,outcome:Y,ms:x,chunks:K,received:a,returned:ee}),z)gr({plugin:e.name,tier:u,event:o.event,ms:x})}}

// --- ye (offset 176447375) ---
function ye(H){return Pu().log(`${e.name}: its next() stream rejected below it (${o.event}); the rejection passes up`),H}function Me(H,x,h){let T=o.raiseArgument?.(H)??H;Pu().handedOn(ke,T);let j=new AbortController;$d(v.signal,j),$d(x,j);let B=gt(f.seal);if(!v.signal.aborted)f.beneath=B;let{carry:D}=o,fe=void 0,q={run:B,floors:h},te=en({source:r(T,j.signal,q),name:e.name,away:ne,carry:(G)=>D===void 0?G:D(G,T,a,e),onChunk:(G)=>{if(typeof G==="object"&&G!==null)xe.add(G);ie(),ue=Se?[]:[G],Ee?.pulled(G),E()}});return V.push(te),le.set(te,H),te}let he=(H)=>c5(async function*(){try{return yield*H.readOn("hook")}finally{if(!H.progress.done)H.progress.closed=!0}}),Te=(H,x,h=c)=>{let T=Qe({handler:e,site:o,e:a},H);if(Ae)throw Ao(e.name);return Ot(),he(Me(T,x,h))};function Ot(){for(let H of V)if(H.progress.closed&&!H.progress.done)H.progress.done=!0,dit(H.source),ge(H)}let St=(H)=>Oo(c,H,{plugin:e.name,tier:u}),ho=JLi({call:Te,to:(H,...x)=>Te(H,void 0,St(x)),signal:k.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>O.reading()});function At(H){let x=$l(H,"held to the site's rule, where it has one; a result with a problem is not used"),h=o.settle,T=me||h===void 0;try{let j=T?x:h(x),B=me?void 0:o.check?.(j,a,V.flatMap((D)=>D.progress.done?[D.progress.result]:[]));return{settled:j,problem:B}}catch(j){let D=`a result the site cannot read (${pe(j)})`;return{settled:x,problem:D}}}function pt(H){let x=$l(H,"held to the site's rule, where it has one; a problem throws"),h=typeof x==="object"&&x!==null&&xe.has(x),T=Ee?.yielded(x,h);if(T!==void 0)throw X=`a chunk with ${T}`,new Ue(`yielded a chunk with ${T}`);let j=Ee?.restated?.(x)??x;return Pu().handedOn(ke,j,ue),ue=[],j}function Ht(H){let x=V.at(-1);if(H===void 0){if(x?.progress.done===!0)return Y="passed",x.progress.result;throw X="no result",new Ue("returned no result (and read no next() stream to its end)")}let{settled:h,problem:T}=At(H);if(T!==void 0)throw X=T,new Ue(`returned ${T}`);return Y=V.some((B)=>B.progress.done&&dwt(B.progress.result,H))?"passed":"returned",z=V.length===0&&!me&&e.isHop!==!0,h}function ft(){let H=V.at(-1);return H!==void 0&&H.progress.threw===void 0?H:void 0}function Rt(H){let x=p.aborted?void 0:ft();if(V.forEach((h)=>ge(h,h===x?H:void 0)),x!==void 0)le.set(x,H)}async function*mt(H,x){let h=e.catch;if(h===void 0||p.aborted)return{answered:!1,problem:void 0};let T=Ct(qe,p),j=$o(T),B=$Ro(T.expired);U=j;let D=new AbortController,fe=$d(p,D);Oe=ce(D.signal);let q=V.at(-1)?.progress.threw,te,G=(He,Re,Eo=c)=>{let Pt=Qe({handler:e,site:o,e:a},He);if(te!==void 0)return te;return Rt(Pt),te=c5((ft()??Me(Pt,Re,Eo)).readOn()),te},ze=JLi({call:G,to:(He,...Re)=>G(He,void 0,St(Re)),signal:D.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>T.reading(),caught:{error:Qr(x,H,q?.error),called:V.length>0}}),Ge,wo=!1;try{Ge=await j.own(()=>B(Promise.resolve(h(g,ze,{open:G,floors:c})))),wo=!0;while(!0){let He=Ge,Re=await j.own(()=>B(He.next()));if(Re.done===!0){if(wo=!1,Re.value===void 0)return{answered:!1,problem:void 0};let{settled:Pt,problem:lr}=At(Re.value);if(lr===void 0)return{answered:!0,result:Pt};return{answered:!1,problem:`its .catch returned ${lr}`}}let Eo=pt(Re.value);Z(),yield Eo}}catch(He){if(F0t(He,p))throw iit(p,He);return{answered:!1,problem:`its .catch ${T.isExpired()?`ran past its ${qe}ms grace`:`threw ${Gt(He)}`}`}}finally{if(U=P,T.clear(),fe(),Oe(),wo&&Ge!==void 0)D.abort(new Ue(`${e.name}: .catch left`)),dit(Ge)}}async function*ct(H){let x=O.isExpired(),h=Ze(e,pe(H)),T=x?void 0:V.at(-1)?.progress.threw;if(T!==void 0&&e.catch===void 0)throw ye(T.error);Ae=!0,Oe();for(let G of V)G.progress.revoked=!0;if(Q!==void 0&&re!=="done"){let G=Q;if(x)k.abort(new Ue(`${e.name}: ${O.expiryText()}`)),_o(Promise.resolve().then(()=>G.return(void 0)).catch(()=>{return}),e,o);else await dit(G);re="done"}let j=yield*mt(H,x);if(j.answered)return Pu().log(Ir(e.name,H,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:h,effect:bpl,hasOverrun:!1}),Y="caught",j.result;if(Se=!0,Rt(a),T!==void 0)throw ye(T.error);let B=ft(),D=B?.progress.done===!0,fe=K>0||B!==void 0,q=V.length>0&&p.aborted&&_Oe(p,Eac)!==!0,te=q?Wt:D?Cr:fe?xp:kpl;if(Io({error:H,handler:e,site:o,effect:te,cause:{expiredMs:x?I:void 0,lingeredMs:O.hasGraceExpired()?e8t:void 0,shape:X,caught:j.problem}}),q)throw iit(p);if(B?.progress.done===!0)return Y=x?"expired":"kept",B.progress.result;if(B!==void 0)return Y=x?"expired":"kept",yield*B_e(B.readOn(),Z);if(i)throw H;return Y=x?"expired":"skipped",yield*B_e(Me(a,void 0,c).readOn(),Z)}try{try{if(re="running",Q=await A(()=>L(Promise.resolve(e.run(g,ho,{open:Te,floors:c,seal:y})))),!(typeof Q==="object"&&Q!==null&&typeof Q.next==="function"))throw re="done",X="no stream",new Ue("returned no stream: a hook on a streaming event is an async generator, async function* ($, e, next) {}");while(!0){re="running",E();let x=Q,h=await A(()=>L(x.next())).catch((j)=>{if(!O.isExpired())re="done";throw j});if(h.done===!0)return re="done",ee=Ht(h.value),ee;re="suspended";let T=pt(h.value);Z(),yield T}}catch(H){if(F0t(H,p))throw iit(p,H);return ee=yield*ct(H),ee}}finally{if(Ae=!0,Oe(),ie(),ee!==void 0){let h=V.map((T)=>T.progress.result);Pu().handedOn(ke,ee,h.filter(Boolean))}if(O.clear(),w(),Q!==void 0&&re==="suspended")await dit(Q);if(V.some((h)=>!h.progress.done))v.abort(new l$e(`${e.name} settled the call`));for(let h of V)if(!h.progress.done)h.progress.done=!0,await dit(h.source);ge(),R();let x=N();if(tt(f,{index:t,plugin:e.isCore===!0?Ff:e.name,tier:u,event:o.event,outcome:Y,ms:x,chunks:K,received:a,returned:ee}),z)gr({plugin:e.name,tier:u,event:o.event,ms:x})}}

// --- Me (offset 176447496) ---
function Me(H,x,h){let T=o.raiseArgument?.(H)??H;Pu().handedOn(ke,T);let j=new AbortController;$d(v.signal,j),$d(x,j);let B=gt(f.seal);if(!v.signal.aborted)f.beneath=B;let{carry:D}=o,fe=void 0,q={run:B,floors:h},te=en({source:r(T,j.signal,q),name:e.name,away:ne,carry:(G)=>D===void 0?G:D(G,T,a,e),onChunk:(G)=>{if(typeof G==="object"&&G!==null)xe.add(G);ie(),ue=Se?[]:[G],Ee?.pulled(G),E()}});return V.push(te),le.set(te,H),te}let he=(H)=>c5(async function*(){try{return yield*H.readOn("hook")}finally{if(!H.progress.done)H.progress.closed=!0}}),Te=(H,x,h=c)=>{let T=Qe({handler:e,site:o,e:a},H);if(Ae)throw Ao(e.name);return Ot(),he(Me(T,x,h))};function Ot(){for(let H of V)if(H.progress.closed&&!H.progress.done)H.progress.done=!0,dit(H.source),ge(H)}let St=(H)=>Oo(c,H,{plugin:e.name,tier:u}),ho=JLi({call:Te,to:(H,...x)=>Te(H,void 0,St(x)),signal:k.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>O.reading()});function At(H){let x=$l(H,"held to the site's rule, where it has one; a result with a problem is not used"),h=o.settle,T=me||h===void 0;try{let j=T?x:h(x),B=me?void 0:o.check?.(j,a,V.flatMap((D)=>D.progress.done?[D.progress.result]:[]));return{settled:j,problem:B}}catch(j){let D=`a result the site cannot read (${pe(j)})`;return{settled:x,problem:D}}}function pt(H){let x=$l(H,"held to the site's rule, where it has one; a problem throws"),h=typeof x==="object"&&x!==null&&xe.has(x),T=Ee?.yielded(x,h);if(T!==void 0)throw X=`a chunk with ${T}`,new Ue(`yielded a chunk with ${T}`);let j=Ee?.restated?.(x)??x;return Pu().handedOn(ke,j,ue),ue=[],j}function Ht(H){let x=V.at(-1);if(H===void 0){if(x?.progress.done===!0)return Y="passed",x.progress.result;throw X="no result",new Ue("returned no result (and read no next() stream to its end)")}let{settled:h,problem:T}=At(H);if(T!==void 0)throw X=T,new Ue(`returned ${T}`);return Y=V.some((B)=>B.progress.done&&dwt(B.progress.result,H))?"passed":"returned",z=V.length===0&&!me&&e.isHop!==!0,h}function ft(){let H=V.at(-1);return H!==void 0&&H.progress.threw===void 0?H:void 0}function Rt(H){let x=p.aborted?void 0:ft();if(V.forEach((h)=>ge(h,h===x?H:void 0)),x!==void 0)le.set(x,H)}async function*mt(H,x){let h=e.catch;if(h===void 0||p.aborted)return{answered:!1,problem:void 0};let T=Ct(qe,p),j=$o(T),B=$Ro(T.expired);U=j;let D=new AbortController,fe=$d(p,D);Oe=ce(D.signal);let q=V.at(-1)?.progress.threw,te,G=(He,Re,Eo=c)=>{let Pt=Qe({handler:e,site:o,e:a},He);if(te!==void 0)return te;return Rt(Pt),te=c5((ft()??Me(Pt,Re,Eo)).readOn()),te},ze=JLi({call:G,to:(He,...Re)=>G(He,void 0,St(Re)),signal:D.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>T.reading(),caught:{error:Qr(x,H,q?.error),called:V.length>0}}),Ge,wo=!1;try{Ge=await j.own(()=>B(Promise.resolve(h(g,ze,{open:G,floors:c})))),wo=!0;while(!0){let He=Ge,Re=await j.own(()=>B(He.next()));if(Re.done===!0){if(wo=!1,Re.value===void 0)return{answered:!1,problem:void 0};let{settled:Pt,problem:lr}=At(Re.value);if(lr===void 0)return{answered:!0,result:Pt};return{answered:!1,problem:`its .catch returned ${lr}`}}let Eo=pt(Re.value);Z(),yield Eo}}catch(He){if(F0t(He,p))throw iit(p,He);return{answered:!1,problem:`its .catch ${T.isExpired()?`ran past its ${qe}ms grace`:`threw ${Gt(He)}`}`}}finally{if(U=P,T.clear(),fe(),Oe(),wo&&Ge!==void 0)D.abort(new Ue(`${e.name}: .catch left`)),dit(Ge)}}async function*ct(H){let x=O.isExpired(),h=Ze(e,pe(H)),T=x?void 0:V.at(-1)?.progress.threw;if(T!==void 0&&e.catch===void 0)throw ye(T.error);Ae=!0,Oe();for(let G of V)G.progress.revoked=!0;if(Q!==void 0&&re!=="done"){let G=Q;if(x)k.abort(new Ue(`${e.name}: ${O.expiryText()}`)),_o(Promise.resolve().then(()=>G.return(void 0)).catch(()=>{return}),e,o);else await dit(G);re="done"}let j=yield*mt(H,x);if(j.answered)return Pu().log(Ir(e.name,H,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:h,effect:bpl,hasOverrun:!1}),Y="caught",j.result;if(Se=!0,Rt(a),T!==void 0)throw ye(T.error);let B=ft(),D=B?.progress.done===!0,fe=K>0||B!==void 0,q=V.length>0&&p.aborted&&_Oe(p,Eac)!==!0,te=q?Wt:D?Cr:fe?xp:kpl;if(Io({error:H,handler:e,site:o,effect:te,cause:{expiredMs:x?I:void 0,lingeredMs:O.hasGraceExpired()?e8t:void 0,shape:X,caught:j.problem}}),q)throw iit(p);if(B?.progress.done===!0)return Y=x?"expired":"kept",B.progress.result;if(B!==void 0)return Y=x?"expired":"kept",yield*B_e(B.readOn(),Z);if(i)throw H;return Y=x?"expired":"skipped",yield*B_e(Me(a,void 0,c).readOn(),Z)}try{try{if(re="running",Q=await A(()=>L(Promise.resolve(e.run(g,ho,{open:Te,floors:c,seal:y})))),!(typeof Q==="object"&&Q!==null&&typeof Q.next==="function"))throw re="done",X="no stream",new Ue("returned no stream: a hook on a streaming event is an async generator, async function* ($, e, next) {}");while(!0){re="running",E();let x=Q,h=await A(()=>L(x.next())).catch((j)=>{if(!O.isExpired())re="done";throw j});if(h.done===!0)return re="done",ee=Ht(h.value),ee;re="suspended";let T=pt(h.value);Z(),yield T}}catch(H){if(F0t(H,p))throw iit(p,H);return ee=yield*ct(H),ee}}finally{if(Ae=!0,Oe(),ie(),ee!==void 0){let h=V.map((T)=>T.progress.result);Pu().handedOn(ke,ee,h.filter(Boolean))}if(O.clear(),w(),Q!==void 0&&re==="suspended")await dit(Q);if(V.some((h)=>!h.progress.done))v.abort(new l$e(`${e.name} settled the call`));for(let h of V)if(!h.progress.done)h.progress.done=!0,await dit(h.source);ge(),R();let x=N();if(tt(f,{index:t,plugin:e.isCore===!0?Ff:e.name,tier:u,event:o.event,outcome:Y,ms:x,chunks:K,received:a,returned:ee}),z)gr({plugin:e.name,tier:u,event:o.event,ms:x})}}

// --- Ot (offset 176448142) ---
function Ot(){for(let H of V)if(H.progress.closed&&!H.progress.done)H.progress.done=!0,dit(H.source),ge(H)}let St=(H)=>Oo(c,H,{plugin:e.name,tier:u}),ho=JLi({call:Te,to:(H,...x)=>Te(H,void 0,St(x)),signal:k.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>O.reading()});function At(H){let x=$l(H,"held to the site's rule, where it has one; a result with a problem is not used"),h=o.settle,T=me||h===void 0;try{let j=T?x:h(x),B=me?void 0:o.check?.(j,a,V.flatMap((D)=>D.progress.done?[D.progress.result]:[]));return{settled:j,problem:B}}catch(j){let D=`a result the site cannot read (${pe(j)})`;return{settled:x,problem:D}}}function pt(H){let x=$l(H,"held to the site's rule, where it has one; a problem throws"),h=typeof x==="object"&&x!==null&&xe.has(x),T=Ee?.yielded(x,h);if(T!==void 0)throw X=`a chunk with ${T}`,new Ue(`yielded a chunk with ${T}`);let j=Ee?.restated?.(x)??x;return Pu().handedOn(ke,j,ue),ue=[],j}function Ht(H){let x=V.at(-1);if(H===void 0){if(x?.progress.done===!0)return Y="passed",x.progress.result;throw X="no result",new Ue("returned no result (and read no next() stream to its end)")}let{settled:h,problem:T}=At(H);if(T!==void 0)throw X=T,new Ue(`returned ${T}`);return Y=V.some((B)=>B.progress.done&&dwt(B.progress.result,H))?"passed":"returned",z=V.length===0&&!me&&e.isHop!==!0,h}function ft(){let H=V.at(-1);return H!==void 0&&H.progress.threw===void 0?H:void 0}function Rt(H){let x=p.aborted?void 0:ft();if(V.forEach((h)=>ge(h,h===x?H:void 0)),x!==void 0)le.set(x,H)}async function*mt(H,x){let h=e.catch;if(h===void 0||p.aborted)return{answered:!1,problem:void 0};let T=Ct(qe,p),j=$o(T),B=$Ro(T.expired);U=j;let D=new AbortController,fe=$d(p,D);Oe=ce(D.signal);let q=V.at(-1)?.progress.threw,te,G=(He,Re,Eo=c)=>{let Pt=Qe({handler:e,site:o,e:a},He);if(te!==void 0)return te;return Rt(Pt),te=c5((ft()??Me(Pt,Re,Eo)).readOn()),te},ze=JLi({call:G,to:(He,...Re)=>G(He,void 0,St(Re)),signal:D.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>T.reading(),caught:{error:Qr(x,H,q?.error),called:V.length>0}}),Ge,wo=!1;try{Ge=await j.own(()=>B(Promise.resolve(h(g,ze,{open:G,floors:c})))),wo=!0;while(!0){let He=Ge,Re=await j.own(()=>B(He.next()));if(Re.done===!0){if(wo=!1,Re.value===void 0)return{answered:!1,problem:void 0};let{settled:Pt,problem:lr}=At(Re.value);if(lr===void 0)return{answered:!0,result:Pt};return{answered:!1,problem:`its .catch returned ${lr}`}}let Eo=pt(Re.value);Z(),yield Eo}}catch(He){if(F0t(He,p))throw iit(p,He);return{answered:!1,problem:`its .catch ${T.isExpired()?`ran past its ${qe}ms grace`:`threw ${Gt(He)}`}`}}finally{if(U=P,T.clear(),fe(),Oe(),wo&&Ge!==void 0)D.abort(new Ue(`${e.name}: .catch left`)),dit(Ge)}}async function*ct(H){let x=O.isExpired(),h=Ze(e,pe(H)),T=x?void 0:V.at(-1)?.progress.threw;if(T!==void 0&&e.catch===void 0)throw ye(T.error);Ae=!0,Oe();for(let G of V)G.progress.revoked=!0;if(Q!==void 0&&re!=="done"){let G=Q;if(x)k.abort(new Ue(`${e.name}: ${O.expiryText()}`)),_o(Promise.resolve().then(()=>G.return(void 0)).catch(()=>{return}),e,o);else await dit(G);re="done"}let j=yield*mt(H,x);if(j.answered)return Pu().log(Ir(e.name,H,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:h,effect:bpl,hasOverrun:!1}),Y="caught",j.result;if(Se=!0,Rt(a),T!==void 0)throw ye(T.error);let B=ft(),D=B?.progress.done===!0,fe=K>0||B!==void 0,q=V.length>0&&p.aborted&&_Oe(p,Eac)!==!0,te=q?Wt:D?Cr:fe?xp:kpl;if(Io({error:H,handler:e,site:o,effect:te,cause:{expiredMs:x?I:void 0,lingeredMs:O.hasGraceExpired()?e8t:void 0,shape:X,caught:j.problem}}),q)throw iit(p);if(B?.progress.done===!0)return Y=x?"expired":"kept",B.progress.result;if(B!==void 0)return Y=x?"expired":"kept",yield*B_e(B.readOn(),Z);if(i)throw H;return Y=x?"expired":"skipped",yield*B_e(Me(a,void 0,c).readOn(),Z)}try{try{if(re="running",Q=await A(()=>L(Promise.resolve(e.run(g,ho,{open:Te,floors:c,seal:y})))),!(typeof Q==="object"&&Q!==null&&typeof Q.next==="function"))throw re="done",X="no stream",new Ue("returned no stream: a hook on a streaming event is an async generator, async function* ($, e, next) {}");while(!0){re="running",E();let x=Q,h=await A(()=>L(x.next())).catch((j)=>{if(!O.isExpired())re="done";throw j});if(h.done===!0)return re="done",ee=Ht(h.value),ee;re="suspended";let T=pt(h.value);Z(),yield T}}catch(H){if(F0t(H,p))throw iit(p,H);return ee=yield*ct(H),ee}}finally{if(Ae=!0,Oe(),ie(),ee!==void 0){let h=V.map((T)=>T.progress.result);Pu().handedOn(ke,ee,h.filter(Boolean))}if(O.clear(),w(),Q!==void 0&&re==="suspended")await dit(Q);if(V.some((h)=>!h.progress.done))v.abort(new l$e(`${e.name} settled the call`));for(let h of V)if(!h.progress.done)h.progress.done=!0,await dit(h.source);ge(),R();let x=N();if(tt(f,{index:t,plugin:e.isCore===!0?Ff:e.name,tier:u,event:o.event,outcome:Y,ms:x,chunks:K,received:a,returned:ee}),z)gr({plugin:e.name,tier:u,event:o.event,ms:x})}}

// --- At (offset 176448450) ---
function At(H){let x=$l(H,"held to the site's rule, where it has one; a result with a problem is not used"),h=o.settle,T=me||h===void 0;try{let j=T?x:h(x),B=me?void 0:o.check?.(j,a,V.flatMap((D)=>D.progress.done?[D.progress.result]:[]));return{settled:j,problem:B}}catch(j){let D=`a result the site cannot read (${pe(j)})`;return{settled:x,problem:D}}}function pt(H){let x=$l(H,"held to the site's rule, where it has one; a problem throws"),h=typeof x==="object"&&x!==null&&xe.has(x),T=Ee?.yielded(x,h);if(T!==void 0)throw X=`a chunk with ${T}`,new Ue(`yielded a chunk with ${T}`);let j=Ee?.restated?.(x)??x;return Pu().handedOn(ke,j,ue),ue=[],j}function Ht(H){let x=V.at(-1);if(H===void 0){if(x?.progress.done===!0)return Y="passed",x.progress.result;throw X="no result",new Ue("returned no result (and read no next() stream to its end)")}let{settled:h,problem:T}=At(H);if(T!==void 0)throw X=T,new Ue(`returned ${T}`);return Y=V.some((B)=>B.progress.done&&dwt(B.progress.result,H))?"passed":"returned",z=V.length===0&&!me&&e.isHop!==!0,h}function ft(){let H=V.at(-1);return H!==void 0&&H.progress.threw===void 0?H:void 0}function Rt(H){let x=p.aborted?void 0:ft();if(V.forEach((h)=>ge(h,h===x?H:void 0)),x!==void 0)le.set(x,H)}async function*mt(H,x){let h=e.catch;if(h===void 0||p.aborted)return{answered:!1,problem:void 0};let T=Ct(qe,p),j=$o(T),B=$Ro(T.expired);U=j;let D=new AbortController,fe=$d(p,D);Oe=ce(D.signal);let q=V.at(-1)?.progress.threw,te,G=(He,Re,Eo=c)=>{let Pt=Qe({handler:e,site:o,e:a},He);if(te!==void 0)return te;return Rt(Pt),te=c5((ft()??Me(Pt,Re,Eo)).readOn()),te},ze=JLi({call:G,to:(He,...Re)=>G(He,void 0,St(Re)),signal:D.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>T.reading(),caught:{error:Qr(x,H,q?.error),called:V.length>0}}),Ge,wo=!1;try{Ge=await j.own(()=>B(Promise.resolve(h(g,ze,{open:G,floors:c})))),wo=!0;while(!0){let He=Ge,Re=await j.own(()=>B(He.next()));if(Re.done===!0){if(wo=!1,Re.value===void 0)return{answered:!1,problem:void 0};let{settled:Pt,problem:lr}=At(Re.value);if(lr===void 0)return{answered:!0,result:Pt};return{answered:!1,problem:`its .catch returned ${lr}`}}let Eo=pt(Re.value);Z(),yield Eo}}catch(He){if(F0t(He,p))throw iit(p,He);return{answered:!1,problem:`its .catch ${T.isExpired()?`ran past its ${qe}ms grace`:`threw ${Gt(He)}`}`}}finally{if(U=P,T.clear(),fe(),Oe(),wo&&Ge!==void 0)D.abort(new Ue(`${e.name}: .catch left`)),dit(Ge)}}async function*ct(H){let x=O.isExpired(),h=Ze(e,pe(H)),T=x?void 0:V.at(-1)?.progress.threw;if(T!==void 0&&e.catch===void 0)throw ye(T.error);Ae=!0,Oe();for(let G of V)G.progress.revoked=!0;if(Q!==void 0&&re!=="done"){let G=Q;if(x)k.abort(new Ue(`${e.name}: ${O.expiryText()}`)),_o(Promise.resolve().then(()=>G.return(void 0)).catch(()=>{return}),e,o);else await dit(G);re="done"}let j=yield*mt(H,x);if(j.answered)return Pu().log(Ir(e.name,H,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:h,effect:bpl,hasOverrun:!1}),Y="caught",j.result;if(Se=!0,Rt(a),T!==void 0)throw ye(T.error);let B=ft(),D=B?.progress.done===!0,fe=K>0||B!==void 0,q=V.length>0&&p.aborted&&_Oe(p,Eac)!==!0,te=q?Wt:D?Cr:fe?xp:kpl;if(Io({error:H,handler:e,site:o,effect:te,cause:{expiredMs:x?I:void 0,lingeredMs:O.hasGraceExpired()?e8t:void 0,shape:X,caught:j.problem}}),q)throw iit(p);if(B?.progress.done===!0)return Y=x?"expired":"kept",B.progress.result;if(B!==void 0)return Y=x?"expired":"kept",yield*B_e(B.readOn(),Z);if(i)throw H;return Y=x?"expired":"skipped",yield*B_e(Me(a,void 0,c).readOn(),Z)}try{try{if(re="running",Q=await A(()=>L(Promise.resolve(e.run(g,ho,{open:Te,floors:c,seal:y})))),!(typeof Q==="object"&&Q!==null&&typeof Q.next==="function"))throw re="done",X="no stream",new Ue("returned no stream: a hook on a streaming event is an async generator, async function* ($, e, next) {}");while(!0){re="running",E();let x=Q,h=await A(()=>L(x.next())).catch((j)=>{if(!O.isExpired())re="done";throw j});if(h.done===!0)return re="done",ee=Ht(h.value),ee;re="suspended";let T=pt(h.value);Z(),yield T}}catch(H){if(F0t(H,p))throw iit(p,H);return ee=yield*ct(H),ee}}finally{if(Ae=!0,Oe(),ie(),ee!==void 0){let h=V.map((T)=>T.progress.result);Pu().handedOn(ke,ee,h.filter(Boolean))}if(O.clear(),w(),Q!==void 0&&re==="suspended")await dit(Q);if(V.some((h)=>!h.progress.done))v.abort(new l$e(`${e.name} settled the call`));for(let h of V)if(!h.progress.done)h.progress.done=!0,await dit(h.source);ge(),R();let x=N();if(tt(f,{index:t,plugin:e.isCore===!0?Ff:e.name,tier:u,event:o.event,outcome:Y,ms:x,chunks:K,received:a,returned:ee}),z)gr({plugin:e.name,tier:u,event:o.event,ms:x})}}

// --- pt (offset 176448802) ---
function pt(H){let x=$l(H,"held to the site's rule, where it has one; a problem throws"),h=typeof x==="object"&&x!==null&&xe.has(x),T=Ee?.yielded(x,h);if(T!==void 0)throw X=`a chunk with ${T}`,new Ue(`yielded a chunk with ${T}`);let j=Ee?.restated?.(x)??x;return Pu().handedOn(ke,j,ue),ue=[],j}function Ht(H){let x=V.at(-1);if(H===void 0){if(x?.progress.done===!0)return Y="passed",x.progress.result;throw X="no result",new Ue("returned no result (and read no next() stream to its end)")}let{settled:h,problem:T}=At(H);if(T!==void 0)throw X=T,new Ue(`returned ${T}`);return Y=V.some((B)=>B.progress.done&&dwt(B.progress.result,H))?"passed":"returned",z=V.length===0&&!me&&e.isHop!==!0,h}function ft(){let H=V.at(-1);return H!==void 0&&H.progress.threw===void 0?H:void 0}function Rt(H){let x=p.aborted?void 0:ft();if(V.forEach((h)=>ge(h,h===x?H:void 0)),x!==void 0)le.set(x,H)}async function*mt(H,x){let h=e.catch;if(h===void 0||p.aborted)return{answered:!1,problem:void 0};let T=Ct(qe,p),j=$o(T),B=$Ro(T.expired);U=j;let D=new AbortController,fe=$d(p,D);Oe=ce(D.signal);let q=V.at(-1)?.progress.threw,te,G=(He,Re,Eo=c)=>{let Pt=Qe({handler:e,site:o,e:a},He);if(te!==void 0)return te;return Rt(Pt),te=c5((ft()??Me(Pt,Re,Eo)).readOn()),te},ze=JLi({call:G,to:(He,...Re)=>G(He,void 0,St(Re)),signal:D.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>T.reading(),caught:{error:Qr(x,H,q?.error),called:V.length>0}}),Ge,wo=!1;try{Ge=await j.own(()=>B(Promise.resolve(h(g,ze,{open:G,floors:c})))),wo=!0;while(!0){let He=Ge,Re=await j.own(()=>B(He.next()));if(Re.done===!0){if(wo=!1,Re.value===void 0)return{answered:!1,problem:void 0};let{settled:Pt,problem:lr}=At(Re.value);if(lr===void 0)return{answered:!0,result:Pt};return{answered:!1,problem:`its .catch returned ${lr}`}}let Eo=pt(Re.value);Z(),yield Eo}}catch(He){if(F0t(He,p))throw iit(p,He);return{answered:!1,problem:`its .catch ${T.isExpired()?`ran past its ${qe}ms grace`:`threw ${Gt(He)}`}`}}finally{if(U=P,T.clear(),fe(),Oe(),wo&&Ge!==void 0)D.abort(new Ue(`${e.name}: .catch left`)),dit(Ge)}}async function*ct(H){let x=O.isExpired(),h=Ze(e,pe(H)),T=x?void 0:V.at(-1)?.progress.threw;if(T!==void 0&&e.catch===void 0)throw ye(T.error);Ae=!0,Oe();for(let G of V)G.progress.revoked=!0;if(Q!==void 0&&re!=="done"){let G=Q;if(x)k.abort(new Ue(`${e.name}: ${O.expiryText()}`)),_o(Promise.resolve().then(()=>G.return(void 0)).catch(()=>{return}),e,o);else await dit(G);re="done"}let j=yield*mt(H,x);if(j.answered)return Pu().log(Ir(e.name,H,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:h,effect:bpl,hasOverrun:!1}),Y="caught",j.result;if(Se=!0,Rt(a),T!==void 0)throw ye(T.error);let B=ft(),D=B?.progress.done===!0,fe=K>0||B!==void 0,q=V.length>0&&p.aborted&&_Oe(p,Eac)!==!0,te=q?Wt:D?Cr:fe?xp:kpl;if(Io({error:H,handler:e,site:o,effect:te,cause:{expiredMs:x?I:void 0,lingeredMs:O.hasGraceExpired()?e8t:void 0,shape:X,caught:j.problem}}),q)throw iit(p);if(B?.progress.done===!0)return Y=x?"expired":"kept",B.progress.result;if(B!==void 0)return Y=x?"expired":"kept",yield*B_e(B.readOn(),Z);if(i)throw H;return Y=x?"expired":"skipped",yield*B_e(Me(a,void 0,c).readOn(),Z)}try{try{if(re="running",Q=await A(()=>L(Promise.resolve(e.run(g,ho,{open:Te,floors:c,seal:y})))),!(typeof Q==="object"&&Q!==null&&typeof Q.next==="function"))throw re="done",X="no stream",new Ue("returned no stream: a hook on a streaming event is an async generator, async function* ($, e, next) {}");while(!0){re="running",E();let x=Q,h=await A(()=>L(x.next())).catch((j)=>{if(!O.isExpired())re="done";throw j});if(h.done===!0)return re="done",ee=Ht(h.value),ee;re="suspended";let T=pt(h.value);Z(),yield T}}catch(H){if(F0t(H,p))throw iit(p,H);return ee=yield*ct(H),ee}}finally{if(Ae=!0,Oe(),ie(),ee!==void 0){let h=V.map((T)=>T.progress.result);Pu().handedOn(ke,ee,h.filter(Boolean))}if(O.clear(),w(),Q!==void 0&&re==="suspended")await dit(Q);if(V.some((h)=>!h.progress.done))v.abort(new l$e(`${e.name} settled the call`));for(let h of V)if(!h.progress.done)h.progress.done=!0,await dit(h.source);ge(),R();let x=N();if(tt(f,{index:t,plugin:e.isCore===!0?Ff:e.name,tier:u,event:o.event,outcome:Y,ms:x,chunks:K,received:a,returned:ee}),z)gr({plugin:e.name,tier:u,event:o.event,ms:x})}}

// --- Ht (offset 176449096) ---
function Ht(H){let x=V.at(-1);if(H===void 0){if(x?.progress.done===!0)return Y="passed",x.progress.result;throw X="no result",new Ue("returned no result (and read no next() stream to its end)")}let{settled:h,problem:T}=At(H);if(T!==void 0)throw X=T,new Ue(`returned ${T}`);return Y=V.some((B)=>B.progress.done&&dwt(B.progress.result,H))?"passed":"returned",z=V.length===0&&!me&&e.isHop!==!0,h}function ft(){let H=V.at(-1);return H!==void 0&&H.progress.threw===void 0?H:void 0}function Rt(H){let x=p.aborted?void 0:ft();if(V.forEach((h)=>ge(h,h===x?H:void 0)),x!==void 0)le.set(x,H)}async function*mt(H,x){let h=e.catch;if(h===void 0||p.aborted)return{answered:!1,problem:void 0};let T=Ct(qe,p),j=$o(T),B=$Ro(T.expired);U=j;let D=new AbortController,fe=$d(p,D);Oe=ce(D.signal);let q=V.at(-1)?.progress.threw,te,G=(He,Re,Eo=c)=>{let Pt=Qe({handler:e,site:o,e:a},He);if(te!==void 0)return te;return Rt(Pt),te=c5((ft()??Me(Pt,Re,Eo)).readOn()),te},ze=JLi({call:G,to:(He,...Re)=>G(He,void 0,St(Re)),signal:D.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>T.reading(),caught:{error:Qr(x,H,q?.error),called:V.length>0}}),Ge,wo=!1;try{Ge=await j.own(()=>B(Promise.resolve(h(g,ze,{open:G,floors:c})))),wo=!0;while(!0){let He=Ge,Re=await j.own(()=>B(He.next()));if(Re.done===!0){if(wo=!1,Re.value===void 0)return{answered:!1,problem:void 0};let{settled:Pt,problem:lr}=At(Re.value);if(lr===void 0)return{answered:!0,result:Pt};return{answered:!1,problem:`its .catch returned ${lr}`}}let Eo=pt(Re.value);Z(),yield Eo}}catch(He){if(F0t(He,p))throw iit(p,He);return{answered:!1,problem:`its .catch ${T.isExpired()?`ran past its ${qe}ms grace`:`threw ${Gt(He)}`}`}}finally{if(U=P,T.clear(),fe(),Oe(),wo&&Ge!==void 0)D.abort(new Ue(`${e.name}: .catch left`)),dit(Ge)}}async function*ct(H){let x=O.isExpired(),h=Ze(e,pe(H)),T=x?void 0:V.at(-1)?.progress.threw;if(T!==void 0&&e.catch===void 0)throw ye(T.error);Ae=!0,Oe();for(let G of V)G.progress.revoked=!0;if(Q!==void 0&&re!=="done"){let G=Q;if(x)k.abort(new Ue(`${e.name}: ${O.expiryText()}`)),_o(Promise.resolve().then(()=>G.return(void 0)).catch(()=>{return}),e,o);else await dit(G);re="done"}let j=yield*mt(H,x);if(j.answered)return Pu().log(Ir(e.name,H,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:h,effect:bpl,hasOverrun:!1}),Y="caught",j.result;if(Se=!0,Rt(a),T!==void 0)throw ye(T.error);let B=ft(),D=B?.progress.done===!0,fe=K>0||B!==void 0,q=V.length>0&&p.aborted&&_Oe(p,Eac)!==!0,te=q?Wt:D?Cr:fe?xp:kpl;if(Io({error:H,handler:e,site:o,effect:te,cause:{expiredMs:x?I:void 0,lingeredMs:O.hasGraceExpired()?e8t:void 0,shape:X,caught:j.problem}}),q)throw iit(p);if(B?.progress.done===!0)return Y=x?"expired":"kept",B.progress.result;if(B!==void 0)return Y=x?"expired":"kept",yield*B_e(B.readOn(),Z);if(i)throw H;return Y=x?"expired":"skipped",yield*B_e(Me(a,void 0,c).readOn(),Z)}try{try{if(re="running",Q=await A(()=>L(Promise.resolve(e.run(g,ho,{open:Te,floors:c,seal:y})))),!(typeof Q==="object"&&Q!==null&&typeof Q.next==="function"))throw re="done",X="no stream",new Ue("returned no stream: a hook on a streaming event is an async generator, async function* ($, e, next) {}");while(!0){re="running",E();let x=Q,h=await A(()=>L(x.next())).catch((j)=>{if(!O.isExpired())re="done";throw j});if(h.done===!0)return re="done",ee=Ht(h.value),ee;re="suspended";let T=pt(h.value);Z(),yield T}}catch(H){if(F0t(H,p))throw iit(p,H);return ee=yield*ct(H),ee}}finally{if(Ae=!0,Oe(),ie(),ee!==void 0){let h=V.map((T)=>T.progress.result);Pu().handedOn(ke,ee,h.filter(Boolean))}if(O.clear(),w(),Q!==void 0&&re==="suspended")await dit(Q);if(V.some((h)=>!h.progress.done))v.abort(new l$e(`${e.name} settled the call`));for(let h of V)if(!h.progress.done)h.progress.done=!0,await dit(h.source);ge(),R();let x=N();if(tt(f,{index:t,plugin:e.isCore===!0?Ff:e.name,tier:u,event:o.event,outcome:Y,ms:x,chunks:K,received:a,returned:ee}),z)gr({plugin:e.name,tier:u,event:o.event,ms:x})}}

// --- ft (offset 176449489) ---
function ft(){let H=V.at(-1);return H!==void 0&&H.progress.threw===void 0?H:void 0}function Rt(H){let x=p.aborted?void 0:ft();if(V.forEach((h)=>ge(h,h===x?H:void 0)),x!==void 0)le.set(x,H)}async function*mt(H,x){let h=e.catch;if(h===void 0||p.aborted)return{answered:!1,problem:void 0};let T=Ct(qe,p),j=$o(T),B=$Ro(T.expired);U=j;let D=new AbortController,fe=$d(p,D);Oe=ce(D.signal);let q=V.at(-1)?.progress.threw,te,G=(He,Re,Eo=c)=>{let Pt=Qe({handler:e,site:o,e:a},He);if(te!==void 0)return te;return Rt(Pt),te=c5((ft()??Me(Pt,Re,Eo)).readOn()),te},ze=JLi({call:G,to:(He,...Re)=>G(He,void 0,St(Re)),signal:D.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>T.reading(),caught:{error:Qr(x,H,q?.error),called:V.length>0}}),Ge,wo=!1;try{Ge=await j.own(()=>B(Promise.resolve(h(g,ze,{open:G,floors:c})))),wo=!0;while(!0){let He=Ge,Re=await j.own(()=>B(He.next()));if(Re.done===!0){if(wo=!1,Re.value===void 0)return{answered:!1,problem:void 0};let{settled:Pt,problem:lr}=At(Re.value);if(lr===void 0)return{answered:!0,result:Pt};return{answered:!1,problem:`its .catch returned ${lr}`}}let Eo=pt(Re.value);Z(),yield Eo}}catch(He){if(F0t(He,p))throw iit(p,He);return{answered:!1,problem:`its .catch ${T.isExpired()?`ran past its ${qe}ms grace`:`threw ${Gt(He)}`}`}}finally{if(U=P,T.clear(),fe(),Oe(),wo&&Ge!==void 0)D.abort(new Ue(`${e.name}: .catch left`)),dit(Ge)}}async function*ct(H){let x=O.isExpired(),h=Ze(e,pe(H)),T=x?void 0:V.at(-1)?.progress.threw;if(T!==void 0&&e.catch===void 0)throw ye(T.error);Ae=!0,Oe();for(let G of V)G.progress.revoked=!0;if(Q!==void 0&&re!=="done"){let G=Q;if(x)k.abort(new Ue(`${e.name}: ${O.expiryText()}`)),_o(Promise.resolve().then(()=>G.return(void 0)).catch(()=>{return}),e,o);else await dit(G);re="done"}let j=yield*mt(H,x);if(j.answered)return Pu().log(Ir(e.name,H,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:h,effect:bpl,hasOverrun:!1}),Y="caught",j.result;if(Se=!0,Rt(a),T!==void 0)throw ye(T.error);let B=ft(),D=B?.progress.done===!0,fe=K>0||B!==void 0,q=V.length>0&&p.aborted&&_Oe(p,Eac)!==!0,te=q?Wt:D?Cr:fe?xp:kpl;if(Io({error:H,handler:e,site:o,effect:te,cause:{expiredMs:x?I:void 0,lingeredMs:O.hasGraceExpired()?e8t:void 0,shape:X,caught:j.problem}}),q)throw iit(p);if(B?.progress.done===!0)return Y=x?"expired":"kept",B.progress.result;if(B!==void 0)return Y=x?"expired":"kept",yield*B_e(B.readOn(),Z);if(i)throw H;return Y=x?"expired":"skipped",yield*B_e(Me(a,void 0,c).readOn(),Z)}try{try{if(re="running",Q=await A(()=>L(Promise.resolve(e.run(g,ho,{open:Te,floors:c,seal:y})))),!(typeof Q==="object"&&Q!==null&&typeof Q.next==="function"))throw re="done",X="no stream",new Ue("returned no stream: a hook on a streaming event is an async generator, async function* ($, e, next) {}");while(!0){re="running",E();let x=Q,h=await A(()=>L(x.next())).catch((j)=>{if(!O.isExpired())re="done";throw j});if(h.done===!0)return re="done",ee=Ht(h.value),ee;re="suspended";let T=pt(h.value);Z(),yield T}}catch(H){if(F0t(H,p))throw iit(p,H);return ee=yield*ct(H),ee}}finally{if(Ae=!0,Oe(),ie(),ee!==void 0){let h=V.map((T)=>T.progress.result);Pu().handedOn(ke,ee,h.filter(Boolean))}if(O.clear(),w(),Q!==void 0&&re==="suspended")await dit(Q);if(V.some((h)=>!h.progress.done))v.abort(new l$e(`${e.name} settled the call`));for(let h of V)if(!h.progress.done)h.progress.done=!0,await dit(h.source);ge(),R();let x=N();if(tt(f,{index:t,plugin:e.isCore===!0?Ff:e.name,tier:u,event:o.event,outcome:Y,ms:x,chunks:K,received:a,returned:ee}),z)gr({plugin:e.name,tier:u,event:o.event,ms:x})}}

// --- Rt (offset 176449572) ---
function Rt(H){let x=p.aborted?void 0:ft();if(V.forEach((h)=>ge(h,h===x?H:void 0)),x!==void 0)le.set(x,H)}async function*mt(H,x){let h=e.catch;if(h===void 0||p.aborted)return{answered:!1,problem:void 0};let T=Ct(qe,p),j=$o(T),B=$Ro(T.expired);U=j;let D=new AbortController,fe=$d(p,D);Oe=ce(D.signal);let q=V.at(-1)?.progress.threw,te,G=(He,Re,Eo=c)=>{let Pt=Qe({handler:e,site:o,e:a},He);if(te!==void 0)return te;return Rt(Pt),te=c5((ft()??Me(Pt,Re,Eo)).readOn()),te},ze=JLi({call:G,to:(He,...Re)=>G(He,void 0,St(Re)),signal:D.signal,is:bo(o.event),event:o.event,origin:s,trace:()=>Kt(f.beneath,e.rank),budget:()=>T.reading(),caught:{error:Qr(x,H,q?.error),called:V.length>0}}),Ge,wo=!1;try{Ge=await j.own(()=>B(Promise.resolve(h(g,ze,{open:G,floors:c})))),wo=!0;while(!0){let He=Ge,Re=await j.own(()=>B(He.next()));if(Re.done===!0){if(wo=!1,Re.value===void 0)return{answered:!1,problem:void 0};let{settled:Pt,problem:lr}=At(Re.value);if(lr===void 0)return{answered:!0,result:Pt};return{answered:!1,problem:`its .catch returned ${lr}`}}let Eo=pt(Re.value);Z(),yield Eo}}catch(He){if(F0t(He,p))throw iit(p,He);return{answered:!1,problem:`its .catch ${T.isExpired()?`ran past its ${qe}ms grace`:`threw ${Gt(He)}`}`}}finally{if(U=P,T.clear(),fe(),Oe(),wo&&Ge!==void 0)D.abort(new Ue(`${e.name}: .catch left`)),dit(Ge)}}async function*ct(H){let x=O.isExpired(),h=Ze(e,pe(H)),T=x?void 0:V.at(-1)?.progress.threw;if(T!==void 0&&e.catch===void 0)throw ye(T.error);Ae=!0,Oe();for(let G of V)G.progress.revoked=!0;if(Q!==void 0&&re!=="done"){let G=Q;if(x)k.abort(new Ue(`${e.name}: ${O.expiryText()}`)),_o(Promise.resolve().then(()=>G.return(void 0)).catch(()=>{return}),e,o);else await dit(G);re="done"}let j=yield*mt(H,x);if(j.answered)return Pu().log(Ir(e.name,H,o.event),"warn"),Pu().hookFailed({plugin:e.name,environmentId:e.environmentId,event:o.event,reason:h,effect:bpl,hasOverrun:!1}),Y="caught",j.result;if(Se=!0,Rt(a),T!==void 0)throw ye(T.error);let B=ft(),D=B?.progress.done===!0,fe=K>0||B!==void 0,q=V.length>0&&p.aborted&&_Oe(p,Eac)!==!0,te=q?Wt:D?Cr:fe?xp:kpl;if(Io({error:H,handler:e,site:o,effect:te,cause:{expiredMs:x?I:void 0,lingeredMs:O.hasGraceExpired()?e8t:void 0,shape:X,caught:j.problem}}),q)throw iit(p);if(B?.progress.done===!0)return Y=x?"expired":"kept",B.progress.result;if(B!==void 0)return Y=x?"expired":"kept",yield*B_e(B.readOn(),Z);if(i)throw H;return Y=x?"expired":"skipped",yield*B_e(Me(a,void 0,c).readOn(),Z)}try{try{if(re="running",Q=await A(()=>L(Promise.resolve(e.run(g,ho,{open:Te,floors:c,seal:y})))),!(typeof Q==="object"&&Q!==null&&typeof Q.next==="function"))throw re="done",X="no stream",new Ue("returned no stream: a hook on a streaming event is an async generator, async function* ($, e, next) {}");while(!0){re="running",E();let x=Q,h=await A(()=>L(x.next())).catch((j)=>{if(!O.isExpired())re="done";throw j});if(h.done===!0)return re="done",ee=Ht(h.value),ee;re="suspended";let T=pt(h.value);Z(),yield T}}catch(H){if(F0t(H,p))throw iit(p,H);return ee=yield*ct(H),ee}}finally{if(Ae=!0,Oe(),ie(),ee!==void 0){let h=V.map((T)=>T.progress.result);Pu().handedOn(ke,ee,h.filter(Boolean))}if(O.clear(),w(),Q!==void 0&&re==="suspended")await dit(Q);if(V.some((h)=>!h.progress.done))v.abort(new l$e(`${e.name} settled the call`));for(let h of V)if(!h.progress.done)h.progress.done=!0,await dit(h.source);ge(),R();let x=N();if(tt(f,{index:t,plugin:e.isCore===!0?Ff:e.name,tier:u,event:o.event,outcome:Y,ms:x,chunks:K,received:a,returned:ee}),z)gr({plugin:e.name,tier:u,event:o.event,ms:x})}}

// --- s (offset 176453507) ---
function s(){let[i]=n,a=i?.hop;if(i!==void 0&&a!==void 0)o.push(on(a,n,t));n=[]}for(let i of e){if(!(!r&&i.hop!==void 0&&i.hop.key===n[0]?.hop?.key))s();if(i.hop===void 0){o.push(i);continue}n.push(i)}return s(),o}

// --- hasInstance (offset 176489201) ---
function hasInstance(value) {
      if (this !== Error) return ordinary.call(this, value)
      try {
        if (ordinary.call(Error, value)) return true
      } catch {}
      try {
        return isError(value) === true
      } catch {
        return false
      }
    },
  }

// --- o (offset 176493307) ---
function o(s){if(C6n(s))return s;let{name:i,message:a}=e(s),p=new Ue(a===""?i:a);if(a!==""&&i!==p.name)p.thrownName=i;return iNi(s)?QCs(p):p}function n(s){if(C6n(s)){let m=Z6n(t.makeError((s instanceof Ue?s.thrownName:void 0)??s.name,s.message),eRs(s));return iNi(s)?QCs(m):m}if(s===null||typeof s!=="object"&&typeof s!=="function"||r(s))return s;let{name:a,message:p}=s;return t.makeError(typeof a==="string"?a:"Error",typeof p==="string"?p:d(s))}return{fromEnvironment:o,intoEnvironment:n}}

// --- n (offset 176493448) ---
function n(s){if(C6n(s)){let m=Z6n(t.makeError((s instanceof Ue?s.thrownName:void 0)??s.name,s.message),eRs(s));return iNi(s)?QCs(m):m}if(s===null||typeof s!=="object"&&typeof s!=="function"||r(s))return s;let{name:a,message:p}=s;return t.makeError(typeof a==="string"?a:"Error",typeof p==="string"?p:d(s))}return{fromEnvironment:o,intoEnvironment:n}}

// --- Module (offset 176497842) ---
function Module(bytes) {
    throw refusal('new WebAssembly.Module')
  }
  const calls = {
    async compile(bytes) {
      throw refusal('WebAssembly.compile')
    },
    // Instantiated in the call itself, so a start function runs on the
    // caller's own stack, under its name.
    async instantiate(source, imports = undefined) {
      if (!compiled.has(source)) {
        throw refusal('WebAssembly.instantiate over anything but a module')
      }
      return new Instance(source, imports)
    },
    // True for what $.wasm.compile would take, so feature detection is told
    // there are no threads.
    validate(bytes) {
      const view = over(
        bytes,
        'WebAssembly.validate takes an ArrayBuffer or a view of one',
      )
      if (!isWithinCap(view)) return false
      const own = copied(view)
      if (!apply(realValidate, undefined, [own])) return false
      try {
        return isRefused(own) === false
      } catch {
        throw new Range('Maximum call stack size exceeded.')
      }
    },
  }

  // -- Memory, never shared: each key is asked once, and what the real
  // constructor reads is ours and holds no \`shared\`.
  const MEMORY_KEYS = freeze(['address', 'initial', 'minimum', 'maximum'])
  function Memory(descriptor) {
    if (new.target === undefined) {
      throw new Mistake("WebAssembly.Memory is called with 'new'")
    }
    if (!isObject(descriptor)) {
      throw new Mistake('WebAssembly.Memory takes a descriptor object')
    }
    const read = { __proto__: null }
    for (let at = 0; at < MEMORY_KEYS.length; at += 1) {
      const value = descriptor[MEMORY_KEYS[at]]
      if (value !== undefined) read[MEMORY_KEYS[at]] = value
    }
    if (descriptor.shared) {
      throw new Mistake('WebAssembly.Memory is never shared in a hooks module')
    }
    const made = new RealMemory(read)
    const parent = new.target.prototype
    if (isObject(parent)) setParent(made, parent)
    return made
  }

  const standIn = (stand, Real) => {
    define(stand, 'prototype', { value: Real.prototype, writable: false })
    define(Real.prototype, 'constructor', { value: stand })
    return stand
  }
  for (const name of ['customSections', 'exports', 'imports']) {
    define(Module, name, describe(RealModule, name))
  }

  // An heir of an error kind may still write its own name and message, as
  // an heir of the hardened ones may.
  const ERRORS = ['CompileError', 'LinkError', 'RuntimeError', 'SuspendError']
  const overridable = (holder, key) => {
    const { value, enumerable } = describe(holder, key)
    define(holder, key, {
      get: freeze(function () { return value }),
      set: freeze(function (written) {
        if (this === holder) return
        define(this, key, {
          value: written, writable: true, enumerable: true, configurable: true,
        })
      }),
      enumerable,
      configurable: true,
    })
  }
  for (const name of ERRORS) {
    if (real[name] === undefined) continue
    for (const key of ['name', 'message', 'constructor']) {
      overridable(real[name].prototype, key)
    }
  }

  const KEPT = [
    'Instance', 'Table', 'Global', 'Tag', 'Exception', 'JSTag', 'Suspending',
    'promising', ...ERRORS,
  ]
  const members = {
    __proto__: null,
    Module: standIn(Module, RealModule),
    Memory: standIn(Memory, RealMemory),
    ...calls,
  }
  for (const name of KEPT) members[name] = real[name]
  // A member, its prototype, and every function either holds.
  const frozen = holder => {
    for (const key of Reflect.ownKeys(holder)) {
      const { value, get, set } = describe(holder, key)
      for (const held of [value, get, set]) {
        if (typeof held === 'function') freeze(held)
      }
    }
    return freeze(holder)
  }
  const reduced = {}
  for (const name of Object.keys(members)) {
    const member = members[name]
    if (member === undefined) continue
    const own = describe(member, 'prototype')?.value
    if (isObject(own)) frozen(own)
    define(reduced, name, {
      value: frozen(member),
      enumerable: describe(real, name).enumerable,
    })
  }
  define(reduced, Symbol.toStringTag, { value: 'WebAssembly' })
  define(globalThis, 'WebAssembly', {
    value: freeze(reduced),
    writable: true,
    enumerable: false,
    configurable: true,
  })

  return freeze({
    __proto__: null,
    copyOf: source => {
      const view = over(
        source,
        '$.wasm.compile takes a literal path, or bytes as an ArrayBuffer or ' +
          'a view of one',
      )
      if (!isWithinCap(view)) {
        throw new Range('$.wasm.compile takes at most ${COe} bytes')
      }
      return copied(view)
    },
    compile: async bytes => {
      const made = await apply(realCompile, undefined, [bytes])
      compiled.add(made)
      return made
    },
  })
}

// --- Memory (offset 176499084) ---
function Memory(descriptor) {
    if (new.target === undefined) {
      throw new Mistake("WebAssembly.Memory is called with 'new'")
    }
    if (!isObject(descriptor)) {
      throw new Mistake('WebAssembly.Memory takes a descriptor object')
    }
    const read = { __proto__: null }
    for (let at = 0; at < MEMORY_KEYS.length; at += 1) {
      const value = descriptor[MEMORY_KEYS[at]]
      if (value !== undefined) read[MEMORY_KEYS[at]] = value
    }
    if (descriptor.shared) {
      throw new Mistake('WebAssembly.Memory is never shared in a hooks module')
    }
    const made = new RealMemory(read)
    const parent = new.target.prototype
    if (isObject(parent)) setParent(made, parent)
    return made
  }

  const standIn = (stand, Real) => {
    define(stand, 'prototype', { value: Real.prototype, writable: false })
    define(Real.prototype, 'constructor', { value: stand })
    return stand
  }
  for (const name of ['customSections', 'exports', 'imports']) {
    define(Module, name, describe(RealModule, name))
  }

  // An heir of an error kind may still write its own name and message, as
  // an heir of the hardened ones may.
  const ERRORS = ['CompileError', 'LinkError', 'RuntimeError', 'SuspendError']
  const overridable = (holder, key) => {
    const { value, enumerable } = describe(holder, key)
    define(holder, key, {
      get: freeze(function () { return value }),
      set: freeze(function (written) {
        if (this === holder) return
        define(this, key, {
          value: written, writable: true, enumerable: true, configurable: true,
        })
      }),
      enumerable,
      configurable: true,
    })
  }
  for (const name of ERRORS) {
    if (real[name] === undefined) continue
    for (const key of ['name', 'message', 'constructor']) {
      overridable(real[name].prototype, key)
    }
  }

  const KEPT = [
    'Instance', 'Table', 'Global', 'Tag', 'Exception', 'JSTag', 'Suspending',
    'promising', ...ERRORS,
  ]
  const members = {
    __proto__: null,
    Module: standIn(Module, RealModule),
    Memory: standIn(Memory, RealMemory),
    ...calls,
  }
  for (const name of KEPT) members[name] = real[name]
  // A member, its prototype, and every function either holds.
  const frozen = holder => {
    for (const key of Reflect.ownKeys(holder)) {
      const { value, get, set } = describe(holder, key)
      for (const held of [value, get, set]) {
        if (typeof held === 'function') freeze(held)
      }
    }
    return freeze(holder)
  }
  const reduced = {}
  for (const name of Object.keys(members)) {
    const member = members[name]
    if (member === undefined) continue
    const own = describe(member, 'prototype')?.value
    if (isObject(own)) frozen(own)
    define(reduced, name, {
      value: frozen(member),
      enumerable: describe(real, name).enumerable,
    })
  }
  define(reduced, Symbol.toStringTag, { value: 'WebAssembly' })
  define(globalThis, 'WebAssembly', {
    value: freeze(reduced),
    writable: true,
    enumerable: false,
    configurable: true,
  })

  return freeze({
    __proto__: null,
    copyOf: source => {
      const view = over(
        source,
        '$.wasm.compile takes a literal path, or bytes as an ArrayBuffer or ' +
          'a view of one',
      )
      if (!isWithinCap(view)) {
        throw new Range('$.wasm.compile takes at most ${COe} bytes')
      }
      return copied(view)
    },
    compile: async bytes => {
      const made = await apply(realCompile, undefined, [bytes])
      compiled.add(made)
      return made
    },
  })
}

// --- p (offset 176511565) ---
function p(){return s??=n(o),s}function m(){return i??=p().then((c)=>(a=Mn(e,{table:c,beneath:new WeakMap,isObserving:!0}),a)),i}let f=N0t({call:e.wrapMethod(m),to:e.wrapMethod(m),signal:n.signal,is:n.is,event:n.event,origin:n.origin,trace:e.wrapMethod(()=>n.trace),budget:e.wrapMethod(()=>n.budget)});try{let c=await e.invoke(t,[De,o,f],void 0,{isEngineStep:!0});if(i===void 0)Xo(e.pluginName,r,"never called next at engine.create; what is beneath runs");else if(c!==a)Xo(e.pluginName,r,"returned something other than next(e) at engine.create, which it only observes; ignored")}catch(c){if(Xo(e.pluginName,r,`failed at engine.create (${d(c)}); passed on`),s===void 0&&n.signal.aborted)throw c}return p()}

// --- m (offset 176511596) ---
function m(){return i??=p().then((c)=>(a=Mn(e,{table:c,beneath:new WeakMap,isObserving:!0}),a)),i}let f=N0t({call:e.wrapMethod(m),to:e.wrapMethod(m),signal:n.signal,is:n.is,event:n.event,origin:n.origin,trace:e.wrapMethod(()=>n.trace),budget:e.wrapMethod(()=>n.budget)});try{let c=await e.invoke(t,[De,o,f],void 0,{isEngineStep:!0});if(i===void 0)Xo(e.pluginName,r,"never called next at engine.create; what is beneath runs");else if(c!==a)Xo(e.pluginName,r,"returned something other than next(e) at engine.create, which it only observes; ignored")}catch(c){if(Xo(e.pluginName,r,`failed at engine.create (${d(c)}); passed on`),s===void 0&&n.signal.aborted)throw c}return p()}

// --- i (offset 176512442) ---
function i(c){return Mn(e,{table:c,beneath:s,isObserving:!1})}let a=async(c)=>i(await n(c)),p=async(c,...y)=>i(await nyr(c,n,y)),m=N0t({call:e.wrapMethod(a),to:e.wrapMethod(p),signal:n.signal,is:n.is,event:n.event,origin:n.origin,trace:e.wrapMethod(()=>n.trace),budget:e.wrapMethod(()=>n.budget)}),f=await e.invoke(t,[De,o,m],void 0,{isEngineStep:!0});return Fc(e,f,s)}

// --- r (offset 176512846) ---
function r({name:o,method:n,args:s},i,a){let p=t.own.get(o);if(!p)throw new Ue(`${t.pluginName} provides no interface named ${o}`);let m=p[n];if(typeof m!=="function")throw new Ue(`$.${o} (${t.pluginName}) has no method ${n}`);if(t.streams.get(o)?.includes(n)!==a)throw new Ue(`$.${o}.${n} (${t.pluginName}) `+(a?"answers once, and was read as a stream":"streams, and was called for one answer"));let f=t.read(m,"length");if(!(a||typeof f==="number"&&f>1))return t.invoke(m,s,p);let y=t.makeSignal();return $d(i,y),t.invoke(m,[s[0],vA({signal:y.signal})],p)}return{get isFinalized(){return t.isFinalized},wrap:Bn(t),finalize:$n(t),call:(o,n)=>r(o,n,!1),open:(o,n)=>r(o,n,!0).then(t.iterate)}}

// --- m (offset 176515389) ---
function m(y,u){if(!MAs(y))throw new Ue(`${e}: $.clock.${u} takes a non-negative number of milliseconds`);if(o())throw uvc(e,`clock.${u}`);return y}function f({event:y,ms:u,fn:l,shouldRepeat:g}){if(typeof l!=="function")throw new Ue(`${e}: $.clock.${y} takes a function`);let k=m(u,y),w=g?Math.max(Gn,k):k,v=i(),R=new Kn(`${e} $.clock.${y}`),I=n7e.getStore()?.trail,O,E=vA({cancel:a(()=>{r?.delete(E),O&&clearImmediate(O),v.abort(new Ue(`${e}: $.clock.${y} cancelled`))})}),L=()=>R.runInAsyncScope(()=>g?It(()=>n(l,[])):n(l,[])).catch((M)=>Pu().log(`${e}: $.clock.${y}: the callback threw: `+d(M),"warn"));function A(M){if(r?.delete(E),!v.signal.aborted)Pu().log(`${e}: $.clock.${y} refused: ${oo(M)}`,"warn")}function N(){if(v.signal.aborted)return;if(!g)r?.delete(E);let M=L();if(g)O=setImmediate(P);return M}function P(){if(!v.signal.aborted)U()}function U(){let M=g?"clock.every":"clock.after",J=()=>t(M,{ms:w},v.signal).then(N,A);p.runInAsyncScope(()=>J())}return r?.add(E),U(),E}async function c(y,u={}){let l=m(y,"sleep"),g=s(u.signal),k=i(),w=$d(g?.signal,k),v=vA({cancel:()=>k.abort(V_e(e))});r?.add(v);try{await t("clock.sleep",{ms:l},k.signal)}finally{r?.delete(v),w(),g?.unlink()}}return vA({now:()=>t("clock.now",{}),sleep:c,after:(y,u)=>f({event:"after",ms:y,fn:u,shouldRepeat:!1}),every:(y,u)=>f({event:"every",ms:y,fn:u,shouldRepeat:!0})})}

// --- f (offset 176515537) ---
function f({event:y,ms:u,fn:l,shouldRepeat:g}){if(typeof l!=="function")throw new Ue(`${e}: $.clock.${y} takes a function`);let k=m(u,y),w=g?Math.max(Gn,k):k,v=i(),R=new Kn(`${e} $.clock.${y}`),I=n7e.getStore()?.trail,O,E=vA({cancel:a(()=>{r?.delete(E),O&&clearImmediate(O),v.abort(new Ue(`${e}: $.clock.${y} cancelled`))})}),L=()=>R.runInAsyncScope(()=>g?It(()=>n(l,[])):n(l,[])).catch((M)=>Pu().log(`${e}: $.clock.${y}: the callback threw: `+d(M),"warn"));function A(M){if(r?.delete(E),!v.signal.aborted)Pu().log(`${e}: $.clock.${y} refused: ${oo(M)}`,"warn")}function N(){if(v.signal.aborted)return;if(!g)r?.delete(E);let M=L();if(g)O=setImmediate(P);return M}function P(){if(!v.signal.aborted)U()}function U(){let M=g?"clock.every":"clock.after",J=()=>t(M,{ms:w},v.signal).then(N,A);p.runInAsyncScope(()=>J())}return r?.add(E),U(),E}async function c(y,u={}){let l=m(y,"sleep"),g=s(u.signal),k=i(),w=$d(g?.signal,k),v=vA({cancel:()=>k.abort(V_e(e))});r?.add(v);try{await t("clock.sleep",{ms:l},k.signal)}finally{r?.delete(v),w(),g?.unlink()}}return vA({now:()=>t("clock.now",{}),sleep:c,after:(y,u)=>f({event:"after",ms:y,fn:u,shouldRepeat:!1}),every:(y,u)=>f({event:"every",ms:y,fn:u,shouldRepeat:!0})})}

// --- A (offset 176515995) ---
function A(M){if(r?.delete(E),!v.signal.aborted)Pu().log(`${e}: $.clock.${y} refused: ${oo(M)}`,"warn")}function N(){if(v.signal.aborted)return;if(!g)r?.delete(E);let M=L();if(g)O=setImmediate(P);return M}function P(){if(!v.signal.aborted)U()}function U(){let M=g?"clock.every":"clock.after",J=()=>t(M,{ms:w},v.signal).then(N,A);p.runInAsyncScope(()=>J())}return r?.add(E),U(),E}

// --- N (offset 176516099) ---
function N(){if(v.signal.aborted)return;if(!g)r?.delete(E);let M=L();if(g)O=setImmediate(P);return M}function P(){if(!v.signal.aborted)U()}function U(){let M=g?"clock.every":"clock.after",J=()=>t(M,{ms:w},v.signal).then(N,A);p.runInAsyncScope(()=>J())}return r?.add(E),U(),E}

// --- P (offset 176516200) ---
function P(){if(!v.signal.aborted)U()}function U(){let M=g?"clock.every":"clock.after",J=()=>t(M,{ms:w},v.signal).then(N,A);p.runInAsyncScope(()=>J())}return r?.add(E),U(),E}

// --- U (offset 176516238) ---
function U(){let M=g?"clock.every":"clock.after",J=()=>t(M,{ms:w},v.signal).then(N,A);p.runInAsyncScope(()=>J())}return r?.add(E),U(),E}

// --- c (offset 176516380) ---
function c(y,u={}){let l=m(y,"sleep"),g=s(u.signal),k=i(),w=$d(g?.signal,k),v=vA({cancel:()=>k.abort(V_e(e))});r?.add(v);try{await t("clock.sleep",{ms:l},k.signal)}finally{r?.delete(v),w(),g?.unlink()}}return vA({now:()=>t("clock.now",{}),sleep:c,after:(y,u)=>f({event:"after",ms:y,fn:u,shouldRepeat:!1}),every:(y,u)=>f({event:"every",ms:y,fn:u,shouldRepeat:!0})})}

// --- r (offset 176533296) ---
function r(o,n){if(typeof o!=="string"||o==="")throw new Ue(`${e}: $.store.${n} takes a non-empty string key`);return o}return vA({get:async(o,n)=>{let s={key:r(o,"get")};return b(n)&&n.isVersioned===!0?st(await t("store.get",{...s,isVersioned:!0}),`${e}: $.store.get`):t("store.get",s)},set:async(o,n,s)=>{let i=`${e}: $.store.set`,a=Tt(s,i,"store"),p=await t("store.set",{value:rr(n,e),key:r(o,"set"),...a});return a&&st(p,i,"isSet")},delete:async(o,n)=>{let s=`${e}: $.store.delete`,i=Tt(n,s,"store"),a=await t("store.delete",{key:r(o,"delete"),...i});return i&&st(a,s,"isDeleted")},keys:()=>t("store.keys",{})})}

// --- r (offset 176533929) ---
function r(o,n){let s=b(o)?o.plugin:void 0,i=b(o)?o.key:void 0,a=b(o)?o.id:void 0;if(!(typeof s==="string"&&typeof i==="string"&&(a===void 0||typeof a==="string")))throw new Ue(`${e}: $.state.${n} takes a reference { plugin, key } (and id for a family's member)`);return a===void 0?{plugin:s,key:i}:{plugin:s,key:i,id:a}}return vA({get:async(o)=>t("state.get",r(o,"get")),set:async(o,n,s)=>t("state.set",{...r(o,"set"),value:rr(n,e,"state.set"),...s?.ifVersion!==void 0&&{ifVersion:s.ifVersion},...s?.lasts!==void 0&&{lasts:s.lasts}})})}

// --- s (offset 176537254) ---
function s(i,a,p){let m=await e(`${i}.register`,a);if(!b(m))return m;let f=gi(a),c=String(m[i]),y=`${i} ${c}`,u=o.get(y),l=u?.spec===f?u:{spec:f};o.set(y,l);let g=t(async()=>{if(n.has(p))await n.get(p);if(n.has(p)||o.get(y)!==l||r())return;o.delete(y),await e("registration.dispose",{kind:i,name:c}).catch((w)=>{if(!o.has(y))o.set(y,l);throw w})}),k=Object.create(Object.getPrototypeOf(m),{...Object.getOwnPropertyDescriptors(m),dispose:{value:d5(g)}});return Object.isFrozen(m)?Object.freeze(k):k}return async(i,a)=>{let p=`${i} ${a.name}`,m=s(i,a,p),f=Promise.allSettled([n.get(p),m]).then(()=>n.get(p)===f&&n.delete(p));return n.set(p,f),m}}

// --- s (offset 176541090) ---
function s(a,p){oxo(p,Ds),xCs(o+=1,Ds);let m=!Ul(a)&&Array.isArray(a);if(Ul(a)||!(m||c_(a)))return a;if(p>1&&nml(a)){let y=rml+r.size;return r.set(y,n(a)),{type:"engine",ref:y}}let f=r.size,c=m?_y(a).map((y)=>s(y,p+1)):An(a,(y)=>s(y,p+1));return r.size===f?a:c}function i(a){if(Ul(a)||!c_(a))return a;if(!Array.isArray(a.children))return a.type==="engine"&&r.get(a.ref)||a;return n(a,Object.assign(t(!0),_y(a.children).map(i)))}return{props:s(e,1),placed:(a)=>r.size===0?a:Object(i(a))}}

// --- i (offset 176541351) ---
function i(a){if(Ul(a)||!c_(a))return a;if(!Array.isArray(a.children))return a.type==="engine"&&r.get(a.ref)||a;return n(a,Object.assign(t(!0),_y(a.children).map(i)))}return{props:s(e,1),placed:(a)=>r.size===0?a:Object(i(a))}}

// --- m (offset 176542578) ---
function m(f){let c=f,{surface:y,component:u}=b(c)?c:{},l=q_e(u)&&typeof Reflect.get(f,"plugin")==="string",g={surface:y,component:l?"Pane":u},k=cac(g);if(k!==void 0)throw new Ue(`${e}: $.ui.resolve ${k}`);return r(g)}return vA({notice:(f,c)=>s("ui.notice",{tool_use_id:f,text:c}),invalidate:(f,c={})=>{let y=b(c)&&Object.keys(c).join()==="agentId"&&c.agentId===void 0;s("ui.invalidate",{event:f,...ir(y?{}:c)})},blit:(f)=>t("ui.blit",Bs(f)),resolve:m,render:async(f)=>{let{props:c,placed:y}=Us(f?.props,o);return y(await t("ui.render",{plugin:f?.plugin,component:f?.component,...f?.requestId!==void 0&&{requestId:f.requestId},props:Object(c)}))},log:i,status:p,ask:async(f,c)=>{if(typeof f!=="string"||f.trim()==="")throw new Ue(`${e}: $.ui.ask takes the question first`);let y=Array.isArray(c)?{options:c}:c??{},u=y.header??"Plugin";if(typeof u!=="string")throw new Ue(`${e}: $.ui.ask takes its header as a string`);let l=Ms(e,y.options),g=ad(f),k=$s(l.map(ad)),w=oe(u,Dd),v=await t("ui.ask",{tool:Cs,questions:[{question:g,header:w,options:k.map((O)=>({label:O,description:""})),multiSelect:y.multiSelect===!0}]}),R=v.result?.answers?.[g],I=(O)=>l.find((E)=>ad(E)===O)??O;if(typeof R==="string")return I(R);if(Array.isArray(R))return R.map((O)=>I(String(O))).join(", ");throw new Ue(`${e}: $.ui.ask: no answer (${oe(v.deny??v.text??"",Wd)||"the dialog was dismissed"})`)},toast:a,notify:(f,c={})=>t("ui.notify",{text:f,...c?.title!==void 0&&{title:c.title},...c?.key!==void 0&&{key:c.key},...c?.delayMs!==void 0&&{delayMs:c.delayMs},...c?.at!==void 0&&{at:c.at},...c?.untilBack!==void 0&&{untilBack:c.untilBack}}),cancelNotify:(f)=>t("ui.cancelNotify",{key:f}),open:(f)=>t("ui.open",{id:f?.id,...f?.title!==void 0&&{title:String(f.title)},...f?.focus!==void 0&&{focus:f.focus},...f?.closeOnEscape!==void 0&&{closeOnEscape:f.closeOnEscape},...f?.holdToasts!==void 0&&{holdToasts:f.holdToasts},...f?.backgroundColor!==void 0&&{backgroundColor:f.backgroundColor},...f?.rows!==void 0&&{rows:f.rows},...f?.columns!==void 0&&{columns:f.columns},...(f?.placement==="widget"||f?.placement==="dialog"||f?.placement==="full")&&{placement:f.placement},...f?.escapeAction!==void 0&&{escapeAction:f.escapeAction},...f?.wait!==void 0&&{wait:f.wait}}),close:(f)=>t("ui.close",{id:f?.id,origin:{kind:"plugin"},...f?.value!==void 0&&{value:f.value}}),panes:()=>t("ui.panes",{}),place:(f)=>t("ui.place",{id:f?.id}),selection:()=>t("ui.selection",{}),scroll:(f)=>t("ui.scroll",{to:f?.to,...f?.in!==void 0&&{in:f.in},...f?.block!==void 0&&{block:f.block}}),focus:(f)=>t("ui.focus",{requestId:f?.requestId,key:f?.key}),copy:(f)=>t("ui.copy",{text:f?.text,...f?.surface!==void 0&&{surface:f.surface}}),browse:(f)=>t("ui.browse",{url:f?.url}),view:(f)=>t("ui.view",ir(f))})}

// --- f (offset 176548562) ---
function f({e:u,passed:l},g){p.set(u,l),s.count+=1,await Promise.resolve(),s.count-=1;let k=await o.run(l,g);if(m.add(g.signal),!k)throw new Ue(`${e}: the on("${n}") hook returned no result`);return k}let c=(u,l)=>N0t({...TAs(u,t),call:t((g)=>(l(),u(g))),to:t((g,...k)=>(l(),nyr(g,u,k)))});async function y(u,l){let g=!1,k=c(l,()=>{g=!0}),w=await Promise.resolve(r.catch?.(u,k)).then((R)=>({answer:R,error:void 0}),(R)=>({answer:void 0,error:R}));if(w.answer!==void 0||g)return ti(w);let v=await o.catch?.(p.get(u)??u,l);if(v===void 0&&w.error!==void 0)throw w.error;return v}return{run:(u,l)=>r.run(u,N0t({...TAs(l,t),call:t((g)=>f({e:u,passed:g},l)),to:t((g,...k)=>f({e:u,passed:g},ei(t,l,k)))})),matcher:i?void 0:[r.matcher,o.matcher],...a?{}:{catch:y},isCaught(u){let l=r.isCaught?.(u),g=o.isCaught?.(u),k=m.has(u)&&g===void 0;return l===void 0?g:l&&k}}}

// --- y (offset 176548858) ---
function y(u,l){let g=!1,k=c(l,()=>{g=!0}),w=await Promise.resolve(r.catch?.(u,k)).then((R)=>({answer:R,error:void 0}),(R)=>({answer:void 0,error:R}));if(w.answer!==void 0||g)return ti(w);let v=await o.catch?.(p.get(u)??u,l);if(v===void 0&&w.error!==void 0)throw w.error;return v}return{run:(u,l)=>r.run(u,N0t({...TAs(l,t),call:t((g)=>f({e:u,passed:g},l)),to:t((g,...k)=>f({e:u,passed:g},ei(t,l,k)))})),matcher:i?void 0:[r.matcher,o.matcher],...a?{}:{catch:y},isCaught(u){let l=r.isCaught?.(u),g=o.isCaught?.(u),k=m.has(u)&&g===void 0;return l===void 0?g:l&&k}}}

// --- o (offset 176556569) ---
function o(){if(e)Atomics.store(e.view,R6n,t())}o(),queueMicrotask(o);try{return await r}finally{o()}}

// --- s (offset 176557959) ---
function s(i){let a=n.get(i);if(a!==void 0)return a;let{index:p,plugin:m,tier:f,event:c,outcome:y,reason:u,ms:l}=i,g=Object.freeze(Object.assign(t({index:p,plugin:m,tier:f,event:c,outcome:y,...u===void 0?{}:{reason:u},ms:l}),{received:r(i.received),returned:i.returned===void 0?void 0:r(i.returned)}));return n.set(i,g),g}return(i)=>{if(i.length===0)return o;let a=t([]);for(let[p,m]of i.entries())a[p]=s(m);return Object.freeze(a)}}

// --- me (offset 176560117) ---
function me(x,h,T){if(u)throw V_e(i);try{let j=await g(()=>Oe(x,h,T));return{...j,value:P(j.value)}}catch(j){throw le(j)}}let Ee=(x)=>ci(x,me),ke=t.isLeavingUncopied!==!0||we!==void 0,{argumentFor:ue,isDelivered:Se}=mi(U),Ae=(x)=>ke?g(()=>M(x)):x;function z(x,h){let j=h==="engine.create"&&a!==void 0&&typeof x==="object"&&x!==null?x:void 0;return j===void 0?J(x):y((D)=>vi(j,J,D))}let K=(x,h)=>ke?dyr(e,g(()=>z(x,h)),dvc):x,Y=(x,h)=>dyr(e,Ae(h),(T)=>nNi(x,T));function ee(x){if(!ke||Se(x))return x;let h=dyr(e,Ae(x),Hxo);if(typeof h==="function"&&typeof x!=="function")throw new Ue(Hxo(Ti(h)));return g(()=>de(x)),h}let X=Fpl(e,k);function Q(x,h){if(u)throw V_e(i);try{return g(()=>U(O(x,U(h))))}catch(T){throw le(T)}}function re(x,h,...T){if(u)throw V_e(i);try{return g(()=>E(x,h,...T))}catch(j){throw le(j)}}let Z=void 0,ce=async(x,h,T,j)=>{if(u)throw V_e(i);let B;try{B=g(()=>T===void 0?O(x,...h):E(T,x,...h))}catch(D){throw j?.isThrownBare===!0?D:le(D)}try{return(await L(B)).v}catch(D){throw j?.isThrownBare===!0?D:le(D)}},ie=di(i,V),ye=hi({context:I,wrapMethod:se,cloneIn:U,pluginName:i,vmClone:P,withSecret:e.withSecret}),Me=Ei({vmClone:P,cloneIn:U}),he=m0i(ye),Te=new WeakMap;function Ot(x,h){let T=ge(h);if(typeof T!=="object"||!T)return T;return Te.set(T,{plugin:i,op:x,message:d(h)}),u?Z6n(T,Te.get(T)):T}let St=ne(async(...x)=>{let[h,T,j]=x,B;try{B=ie(j);let D=(fe)=>r(h,Y(h,fe),B?.signal);return P(await k(Z?.call({event:h,passed:T},D)??D(T)))}catch(D){throw Ot(h,D)}finally{B?.unlink()}}),ho=we&&ne(async(x)=>{try{let{bytes:h}=await k(r(j_e,typeof x==="string"?{path:x}:{bytes:we.copyOf(x)})),T=await k(WRo(i,h,we.compile).finally(()=>ayr(a?.view)));if(u)throw V_e(i);return T}catch(h){throw Ot(j_e,h)}}),At=(...x)=>{let[h,T,j,B]=x,D=ie(j),fe=(G)=>f(h,Y(h,G),D?.signal,B),q=Z?.stream({event:h,passed:T},fe)??fe(T);async function*te(){try{return yield*q}catch(G){throw u?Z6n(G,ZCs(i,h,d(G))):G}finally{D?.unlink()}}return X(A6n(c5(te),()=>{D?.unlink(),q.return(void 0).catch(()=>{return})}))};function pt(x){let h=x?"setInterval":"setTimeout";return d5(se((T,j,...B)=>{if(typeof T!=="function")throw new Ue(`${i}: ${h} takes a function`);if(u)throw new Ue(`${i}: ${h}: its environment was unloaded`);let D=MAs(j)?Math.min(j,2147483647):0,fe=++v,q=wi({pluginName:i,api:h,invoke:(G,ze)=>(ayr(a?.view),x?It(()=>ce(G,ze)):ce(G,ze)),fn:T,args:B}),te=x?setInterval(Do,D,q):setTimeout(Nm,D,{timers:w,id:fe,fire:q});return w.set(fe,{handle:te,repeat:x}),fe}))}let Ht=d5(se((x)=>{if(typeof x!=="number")return;let h=w.get(x);if(h)w.delete(x),cn(h)}));if(s)Object.assign(R,{setTimeout:pt(!1),setInterval:pt(!0),clearTimeout:Ht,clearInterval:Ht,console:Bic(se,`[${i}]`,{isBindable:we!==void 0})});let ft={...t,options:P(t.options)},Rt=(x)=>e.vmFresh?.(x)??Object(P(x?[]:{}));p?.addEventListener("abort",ct,{once:!0});let mt;try{if(mt=await zic({loaded:await n(g),args:ft,host:St,hostStream:At,resolvedTable:he.read,fresh:Rt,invoke:ce,iterate:Ee,streamIn:X,isGeneratorHook:xe,read(x,h){try{return g(()=>e.vmRead(x,h))}catch(T){throw le(T)}},wrapMethod:se,blamedWalk:y,signalFrom:ie,makeSignal:()=>{let{signal:x,abort:h}=V.makeSignal();return{signal:x,abort:(T)=>g(()=>h(ge(T)))}},copyMatcher:N,stamped:g,framed:m,compileWasm:ho}),p?.aborted===!0)throw new Ue(`${i}: unloaded while its module loaded`)}catch(x){throw ct(),x}function ct(){Z?.dispose(),u=!0;for(let x of w.values())cn(x);w.clear()}function H(x){let h=XLi(x),{signal:T,abort:j}=V.makeSignal();return $d(x.signal,{abort:(B)=>g(()=>j(ge(B)))}),{signal:T,is:d5(se(x.is)),event:x.event,origin:U(x.origin),trace:se(()=>Me(x.trace)),budget:se(()=>U(x.budget)),caught:h&&{...h,error:U(h.error)}}}return{activation:mt,invoke:ce,invokeSync:Q,applyIn:re,cloneIn:U,argumentFor:(x,h)=>{let T=ue(x);return Z?.given(h,T)??T},seated:Z?.seated,freezeForNext:Tve,leaving:K,nextFor:(x,h)=>{let T=h==="ui.resolve",B=h==="engine.create"&&a!==void 0?(q)=>g(()=>bi(q,P,y)):P,D=(q,te)=>T?ye(q,xi(te)):B(q);function fe(q,te){async function G(ze){let Ge=ee(ze);return D(await k(te(Ge)),Ge)}return Z?.call({event:h,passed:q,next:x},G)??G(q)}return N0t({...H(x),call:se((q)=>fe(q,x)),to:se((q,...te)=>fe(q,(G)=>nyr(G,x,te.map(P))))})},streamNextFor:(x)=>{function h(T,j){let B=(D)=>j(P(D));return X(Z?.stream({event:x.event,passed:T,next:x},B)??B(T))}return JLi({...H(x),call:se((T)=>h(T,x)),to:se((T,...j)=>h(T,(B)=>vpl(B,x,j.map(P))))})},storeResolved:he.store,dispose:()=>{ct(),mt.dispose()},opFailureOf:(x)=>DAs(Te,x),ownsValue:A}}

// --- z (offset 176560364) ---
function z(x,h){let j=h==="engine.create"&&a!==void 0&&typeof x==="object"&&x!==null?x:void 0;return j===void 0?J(x):y((D)=>vi(j,J,D))}let K=(x,h)=>ke?dyr(e,g(()=>z(x,h)),dvc):x,Y=(x,h)=>dyr(e,Ae(h),(T)=>nNi(x,T));function ee(x){if(!ke||Se(x))return x;let h=dyr(e,Ae(x),Hxo);if(typeof h==="function"&&typeof x!=="function")throw new Ue(Hxo(Ti(h)));return g(()=>de(x)),h}let X=Fpl(e,k);function Q(x,h){if(u)throw V_e(i);try{return g(()=>U(O(x,U(h))))}catch(T){throw le(T)}}function re(x,h,...T){if(u)throw V_e(i);try{return g(()=>E(x,h,...T))}catch(j){throw le(j)}}let Z=void 0,ce=async(x,h,T,j)=>{if(u)throw V_e(i);let B;try{B=g(()=>T===void 0?O(x,...h):E(T,x,...h))}catch(D){throw j?.isThrownBare===!0?D:le(D)}try{return(await L(B)).v}catch(D){throw j?.isThrownBare===!0?D:le(D)}},ie=di(i,V),ye=hi({context:I,wrapMethod:se,cloneIn:U,pluginName:i,vmClone:P,withSecret:e.withSecret}),Me=Ei({vmClone:P,cloneIn:U}),he=m0i(ye),Te=new WeakMap;function Ot(x,h){let T=ge(h);if(typeof T!=="object"||!T)return T;return Te.set(T,{plugin:i,op:x,message:d(h)}),u?Z6n(T,Te.get(T)):T}let St=ne(async(...x)=>{let[h,T,j]=x,B;try{B=ie(j);let D=(fe)=>r(h,Y(h,fe),B?.signal);return P(await k(Z?.call({event:h,passed:T},D)??D(T)))}catch(D){throw Ot(h,D)}finally{B?.unlink()}}),ho=we&&ne(async(x)=>{try{let{bytes:h}=await k(r(j_e,typeof x==="string"?{path:x}:{bytes:we.copyOf(x)})),T=await k(WRo(i,h,we.compile).finally(()=>ayr(a?.view)));if(u)throw V_e(i);return T}catch(h){throw Ot(j_e,h)}}),At=(...x)=>{let[h,T,j,B]=x,D=ie(j),fe=(G)=>f(h,Y(h,G),D?.signal,B),q=Z?.stream({event:h,passed:T},fe)??fe(T);async function*te(){try{return yield*q}catch(G){throw u?Z6n(G,ZCs(i,h,d(G))):G}finally{D?.unlink()}}return X(A6n(c5(te),()=>{D?.unlink(),q.return(void 0).catch(()=>{return})}))};function pt(x){let h=x?"setInterval":"setTimeout";return d5(se((T,j,...B)=>{if(typeof T!=="function")throw new Ue(`${i}: ${h} takes a function`);if(u)throw new Ue(`${i}: ${h}: its environment was unloaded`);let D=MAs(j)?Math.min(j,2147483647):0,fe=++v,q=wi({pluginName:i,api:h,invoke:(G,ze)=>(ayr(a?.view),x?It(()=>ce(G,ze)):ce(G,ze)),fn:T,args:B}),te=x?setInterval(Do,D,q):setTimeout(Nm,D,{timers:w,id:fe,fire:q});return w.set(fe,{handle:te,repeat:x}),fe}))}let Ht=d5(se((x)=>{if(typeof x!=="number")return;let h=w.get(x);if(h)w.delete(x),cn(h)}));if(s)Object.assign(R,{setTimeout:pt(!1),setInterval:pt(!0),clearTimeout:Ht,clearInterval:Ht,console:Bic(se,`[${i}]`,{isBindable:we!==void 0})});let ft={...t,options:P(t.options)},Rt=(x)=>e.vmFresh?.(x)??Object(P(x?[]:{}));p?.addEventListener("abort",ct,{once:!0});let mt;try{if(mt=await zic({loaded:await n(g),args:ft,host:St,hostStream:At,resolvedTable:he.read,fresh:Rt,invoke:ce,iterate:Ee,streamIn:X,isGeneratorHook:xe,read(x,h){try{return g(()=>e.vmRead(x,h))}catch(T){throw le(T)}},wrapMethod:se,blamedWalk:y,signalFrom:ie,makeSignal:()=>{let{signal:x,abort:h}=V.makeSignal();return{signal:x,abort:(T)=>g(()=>h(ge(T)))}},copyMatcher:N,stamped:g,framed:m,compileWasm:ho}),p?.aborted===!0)throw new Ue(`${i}: unloaded while its module loaded`)}catch(x){throw ct(),x}function ct(){Z?.dispose(),u=!0;for(let x of w.values())cn(x);w.clear()}function H(x){let h=XLi(x),{signal:T,abort:j}=V.makeSignal();return $d(x.signal,{abort:(B)=>g(()=>j(ge(B)))}),{signal:T,is:d5(se(x.is)),event:x.event,origin:U(x.origin),trace:se(()=>Me(x.trace)),budget:se(()=>U(x.budget)),caught:h&&{...h,error:U(h.error)}}}return{activation:mt,invoke:ce,invokeSync:Q,applyIn:re,cloneIn:U,argumentFor:(x,h)=>{let T=ue(x);return Z?.given(h,T)??T},seated:Z?.seated,freezeForNext:Tve,leaving:K,nextFor:(x,h)=>{let T=h==="ui.resolve",B=h==="engine.create"&&a!==void 0?(q)=>g(()=>bi(q,P,y)):P,D=(q,te)=>T?ye(q,xi(te)):B(q);function fe(q,te){async function G(ze){let Ge=ee(ze);return D(await k(te(Ge)),Ge)}return Z?.call({event:h,passed:q,next:x},G)??G(q)}return N0t({...H(x),call:se((q)=>fe(q,x)),to:se((q,...te)=>fe(q,(G)=>nyr(G,x,te.map(P))))})},streamNextFor:(x)=>{function h(T,j){let B=(D)=>j(P(D));return X(Z?.stream({event:x.event,passed:T,next:x},B)??B(T))}return JLi({...H(x),call:se((T)=>h(T,x)),to:se((T,...j)=>h(T,(B)=>vpl(B,x,j.map(P))))})},storeResolved:he.store,dispose:()=>{ct(),mt.dispose()},opFailureOf:(x)=>DAs(Te,x),ownsValue:A}}

// --- ee (offset 176560578) ---
function ee(x){if(!ke||Se(x))return x;let h=dyr(e,Ae(x),Hxo);if(typeof h==="function"&&typeof x!=="function")throw new Ue(Hxo(Ti(h)));return g(()=>de(x)),h}let X=Fpl(e,k);function Q(x,h){if(u)throw V_e(i);try{return g(()=>U(O(x,U(h))))}catch(T){throw le(T)}}function re(x,h,...T){if(u)throw V_e(i);try{return g(()=>E(x,h,...T))}catch(j){throw le(j)}}let Z=void 0,ce=async(x,h,T,j)=>{if(u)throw V_e(i);let B;try{B=g(()=>T===void 0?O(x,...h):E(T,x,...h))}catch(D){throw j?.isThrownBare===!0?D:le(D)}try{return(await L(B)).v}catch(D){throw j?.isThrownBare===!0?D:le(D)}},ie=di(i,V),ye=hi({context:I,wrapMethod:se,cloneIn:U,pluginName:i,vmClone:P,withSecret:e.withSecret}),Me=Ei({vmClone:P,cloneIn:U}),he=m0i(ye),Te=new WeakMap;function Ot(x,h){let T=ge(h);if(typeof T!=="object"||!T)return T;return Te.set(T,{plugin:i,op:x,message:d(h)}),u?Z6n(T,Te.get(T)):T}let St=ne(async(...x)=>{let[h,T,j]=x,B;try{B=ie(j);let D=(fe)=>r(h,Y(h,fe),B?.signal);return P(await k(Z?.call({event:h,passed:T},D)??D(T)))}catch(D){throw Ot(h,D)}finally{B?.unlink()}}),ho=we&&ne(async(x)=>{try{let{bytes:h}=await k(r(j_e,typeof x==="string"?{path:x}:{bytes:we.copyOf(x)})),T=await k(WRo(i,h,we.compile).finally(()=>ayr(a?.view)));if(u)throw V_e(i);return T}catch(h){throw Ot(j_e,h)}}),At=(...x)=>{let[h,T,j,B]=x,D=ie(j),fe=(G)=>f(h,Y(h,G),D?.signal,B),q=Z?.stream({event:h,passed:T},fe)??fe(T);async function*te(){try{return yield*q}catch(G){throw u?Z6n(G,ZCs(i,h,d(G))):G}finally{D?.unlink()}}return X(A6n(c5(te),()=>{D?.unlink(),q.return(void 0).catch(()=>{return})}))};function pt(x){let h=x?"setInterval":"setTimeout";return d5(se((T,j,...B)=>{if(typeof T!=="function")throw new Ue(`${i}: ${h} takes a function`);if(u)throw new Ue(`${i}: ${h}: its environment was unloaded`);let D=MAs(j)?Math.min(j,2147483647):0,fe=++v,q=wi({pluginName:i,api:h,invoke:(G,ze)=>(ayr(a?.view),x?It(()=>ce(G,ze)):ce(G,ze)),fn:T,args:B}),te=x?setInterval(Do,D,q):setTimeout(Nm,D,{timers:w,id:fe,fire:q});return w.set(fe,{handle:te,repeat:x}),fe}))}let Ht=d5(se((x)=>{if(typeof x!=="number")return;let h=w.get(x);if(h)w.delete(x),cn(h)}));if(s)Object.assign(R,{setTimeout:pt(!1),setInterval:pt(!0),clearTimeout:Ht,clearInterval:Ht,console:Bic(se,`[${i}]`,{isBindable:we!==void 0})});let ft={...t,options:P(t.options)},Rt=(x)=>e.vmFresh?.(x)??Object(P(x?[]:{}));p?.addEventListener("abort",ct,{once:!0});let mt;try{if(mt=await zic({loaded:await n(g),args:ft,host:St,hostStream:At,resolvedTable:he.read,fresh:Rt,invoke:ce,iterate:Ee,streamIn:X,isGeneratorHook:xe,read(x,h){try{return g(()=>e.vmRead(x,h))}catch(T){throw le(T)}},wrapMethod:se,blamedWalk:y,signalFrom:ie,makeSignal:()=>{let{signal:x,abort:h}=V.makeSignal();return{signal:x,abort:(T)=>g(()=>h(ge(T)))}},copyMatcher:N,stamped:g,framed:m,compileWasm:ho}),p?.aborted===!0)throw new Ue(`${i}: unloaded while its module loaded`)}catch(x){throw ct(),x}function ct(){Z?.dispose(),u=!0;for(let x of w.values())cn(x);w.clear()}function H(x){let h=XLi(x),{signal:T,abort:j}=V.makeSignal();return $d(x.signal,{abort:(B)=>g(()=>j(ge(B)))}),{signal:T,is:d5(se(x.is)),event:x.event,origin:U(x.origin),trace:se(()=>Me(x.trace)),budget:se(()=>U(x.budget)),caught:h&&{...h,error:U(h.error)}}}return{activation:mt,invoke:ce,invokeSync:Q,applyIn:re,cloneIn:U,argumentFor:(x,h)=>{let T=ue(x);return Z?.given(h,T)??T},seated:Z?.seated,freezeForNext:Tve,leaving:K,nextFor:(x,h)=>{let T=h==="ui.resolve",B=h==="engine.create"&&a!==void 0?(q)=>g(()=>bi(q,P,y)):P,D=(q,te)=>T?ye(q,xi(te)):B(q);function fe(q,te){async function G(ze){let Ge=ee(ze);return D(await k(te(Ge)),Ge)}return Z?.call({event:h,passed:q,next:x},G)??G(q)}return N0t({...H(x),call:se((q)=>fe(q,x)),to:se((q,...te)=>fe(q,(G)=>nyr(G,x,te.map(P))))})},streamNextFor:(x)=>{function h(T,j){let B=(D)=>j(P(D));return X(Z?.stream({event:x.event,passed:T,next:x},B)??B(T))}return JLi({...H(x),call:se((T)=>h(T,x)),to:se((T,...j)=>h(T,(B)=>vpl(B,x,j.map(P))))})},storeResolved:he.store,dispose:()=>{ct(),mt.dispose()},opFailureOf:(x)=>DAs(Te,x),ownsValue:A}}

// --- Q (offset 176560749) ---
function Q(x,h){if(u)throw V_e(i);try{return g(()=>U(O(x,U(h))))}catch(T){throw le(T)}}function re(x,h,...T){if(u)throw V_e(i);try{return g(()=>E(x,h,...T))}catch(j){throw le(j)}}let Z=void 0,ce=async(x,h,T,j)=>{if(u)throw V_e(i);let B;try{B=g(()=>T===void 0?O(x,...h):E(T,x,...h))}catch(D){throw j?.isThrownBare===!0?D:le(D)}try{return(await L(B)).v}catch(D){throw j?.isThrownBare===!0?D:le(D)}},ie=di(i,V),ye=hi({context:I,wrapMethod:se,cloneIn:U,pluginName:i,vmClone:P,withSecret:e.withSecret}),Me=Ei({vmClone:P,cloneIn:U}),he=m0i(ye),Te=new WeakMap;function Ot(x,h){let T=ge(h);if(typeof T!=="object"||!T)return T;return Te.set(T,{plugin:i,op:x,message:d(h)}),u?Z6n(T,Te.get(T)):T}let St=ne(async(...x)=>{let[h,T,j]=x,B;try{B=ie(j);let D=(fe)=>r(h,Y(h,fe),B?.signal);return P(await k(Z?.call({event:h,passed:T},D)??D(T)))}catch(D){throw Ot(h,D)}finally{B?.unlink()}}),ho=we&&ne(async(x)=>{try{let{bytes:h}=await k(r(j_e,typeof x==="string"?{path:x}:{bytes:we.copyOf(x)})),T=await k(WRo(i,h,we.compile).finally(()=>ayr(a?.view)));if(u)throw V_e(i);return T}catch(h){throw Ot(j_e,h)}}),At=(...x)=>{let[h,T,j,B]=x,D=ie(j),fe=(G)=>f(h,Y(h,G),D?.signal,B),q=Z?.stream({event:h,passed:T},fe)??fe(T);async function*te(){try{return yield*q}catch(G){throw u?Z6n(G,ZCs(i,h,d(G))):G}finally{D?.unlink()}}return X(A6n(c5(te),()=>{D?.unlink(),q.return(void 0).catch(()=>{return})}))};function pt(x){let h=x?"setInterval":"setTimeout";return d5(se((T,j,...B)=>{if(typeof T!=="function")throw new Ue(`${i}: ${h} takes a function`);if(u)throw new Ue(`${i}: ${h}: its environment was unloaded`);let D=MAs(j)?Math.min(j,2147483647):0,fe=++v,q=wi({pluginName:i,api:h,invoke:(G,ze)=>(ayr(a?.view),x?It(()=>ce(G,ze)):ce(G,ze)),fn:T,args:B}),te=x?setInterval(Do,D,q):setTimeout(Nm,D,{timers:w,id:fe,fire:q});return w.set(fe,{handle:te,repeat:x}),fe}))}let Ht=d5(se((x)=>{if(typeof x!=="number")return;let h=w.get(x);if(h)w.delete(x),cn(h)}));if(s)Object.assign(R,{setTimeout:pt(!1),setInterval:pt(!0),clearTimeout:Ht,clearInterval:Ht,console:Bic(se,`[${i}]`,{isBindable:we!==void 0})});let ft={...t,options:P(t.options)},Rt=(x)=>e.vmFresh?.(x)??Object(P(x?[]:{}));p?.addEventListener("abort",ct,{once:!0});let mt;try{if(mt=await zic({loaded:await n(g),args:ft,host:St,hostStream:At,resolvedTable:he.read,fresh:Rt,invoke:ce,iterate:Ee,streamIn:X,isGeneratorHook:xe,read(x,h){try{return g(()=>e.vmRead(x,h))}catch(T){throw le(T)}},wrapMethod:se,blamedWalk:y,signalFrom:ie,makeSignal:()=>{let{signal:x,abort:h}=V.makeSignal();return{signal:x,abort:(T)=>g(()=>h(ge(T)))}},copyMatcher:N,stamped:g,framed:m,compileWasm:ho}),p?.aborted===!0)throw new Ue(`${i}: unloaded while its module loaded`)}catch(x){throw ct(),x}function ct(){Z?.dispose(),u=!0;for(let x of w.values())cn(x);w.clear()}function H(x){let h=XLi(x),{signal:T,abort:j}=V.makeSignal();return $d(x.signal,{abort:(B)=>g(()=>j(ge(B)))}),{signal:T,is:d5(se(x.is)),event:x.event,origin:U(x.origin),trace:se(()=>Me(x.trace)),budget:se(()=>U(x.budget)),caught:h&&{...h,error:U(h.error)}}}return{activation:mt,invoke:ce,invokeSync:Q,applyIn:re,cloneIn:U,argumentFor:(x,h)=>{let T=ue(x);return Z?.given(h,T)??T},seated:Z?.seated,freezeForNext:Tve,leaving:K,nextFor:(x,h)=>{let T=h==="ui.resolve",B=h==="engine.create"&&a!==void 0?(q)=>g(()=>bi(q,P,y)):P,D=(q,te)=>T?ye(q,xi(te)):B(q);function fe(q,te){async function G(ze){let Ge=ee(ze);return D(await k(te(Ge)),Ge)}return Z?.call({event:h,passed:q,next:x},G)??G(q)}return N0t({...H(x),call:se((q)=>fe(q,x)),to:se((q,...te)=>fe(q,(G)=>nyr(G,x,te.map(P))))})},streamNextFor:(x)=>{function h(T,j){let B=(D)=>j(P(D));return X(Z?.stream({event:x.event,passed:T,next:x},B)??B(T))}return JLi({...H(x),call:se((T)=>h(T,x)),to:se((T,...j)=>h(T,(B)=>vpl(B,x,j.map(P))))})},storeResolved:he.store,dispose:()=>{ct(),mt.dispose()},opFailureOf:(x)=>DAs(Te,x),ownsValue:A}}

// --- re (offset 176560836) ---
function re(x,h,...T){if(u)throw V_e(i);try{return g(()=>E(x,h,...T))}catch(j){throw le(j)}}let Z=void 0,ce=async(x,h,T,j)=>{if(u)throw V_e(i);let B;try{B=g(()=>T===void 0?O(x,...h):E(T,x,...h))}catch(D){throw j?.isThrownBare===!0?D:le(D)}try{return(await L(B)).v}catch(D){throw j?.isThrownBare===!0?D:le(D)}},ie=di(i,V),ye=hi({context:I,wrapMethod:se,cloneIn:U,pluginName:i,vmClone:P,withSecret:e.withSecret}),Me=Ei({vmClone:P,cloneIn:U}),he=m0i(ye),Te=new WeakMap;function Ot(x,h){let T=ge(h);if(typeof T!=="object"||!T)return T;return Te.set(T,{plugin:i,op:x,message:d(h)}),u?Z6n(T,Te.get(T)):T}let St=ne(async(...x)=>{let[h,T,j]=x,B;try{B=ie(j);let D=(fe)=>r(h,Y(h,fe),B?.signal);return P(await k(Z?.call({event:h,passed:T},D)??D(T)))}catch(D){throw Ot(h,D)}finally{B?.unlink()}}),ho=we&&ne(async(x)=>{try{let{bytes:h}=await k(r(j_e,typeof x==="string"?{path:x}:{bytes:we.copyOf(x)})),T=await k(WRo(i,h,we.compile).finally(()=>ayr(a?.view)));if(u)throw V_e(i);return T}catch(h){throw Ot(j_e,h)}}),At=(...x)=>{let[h,T,j,B]=x,D=ie(j),fe=(G)=>f(h,Y(h,G),D?.signal,B),q=Z?.stream({event:h,passed:T},fe)??fe(T);async function*te(){try{return yield*q}catch(G){throw u?Z6n(G,ZCs(i,h,d(G))):G}finally{D?.unlink()}}return X(A6n(c5(te),()=>{D?.unlink(),q.return(void 0).catch(()=>{return})}))};function pt(x){let h=x?"setInterval":"setTimeout";return d5(se((T,j,...B)=>{if(typeof T!=="function")throw new Ue(`${i}: ${h} takes a function`);if(u)throw new Ue(`${i}: ${h}: its environment was unloaded`);let D=MAs(j)?Math.min(j,2147483647):0,fe=++v,q=wi({pluginName:i,api:h,invoke:(G,ze)=>(ayr(a?.view),x?It(()=>ce(G,ze)):ce(G,ze)),fn:T,args:B}),te=x?setInterval(Do,D,q):setTimeout(Nm,D,{timers:w,id:fe,fire:q});return w.set(fe,{handle:te,repeat:x}),fe}))}let Ht=d5(se((x)=>{if(typeof x!=="number")return;let h=w.get(x);if(h)w.delete(x),cn(h)}));if(s)Object.assign(R,{setTimeout:pt(!1),setInterval:pt(!0),clearTimeout:Ht,clearInterval:Ht,console:Bic(se,`[${i}]`,{isBindable:we!==void 0})});let ft={...t,options:P(t.options)},Rt=(x)=>e.vmFresh?.(x)??Object(P(x?[]:{}));p?.addEventListener("abort",ct,{once:!0});let mt;try{if(mt=await zic({loaded:await n(g),args:ft,host:St,hostStream:At,resolvedTable:he.read,fresh:Rt,invoke:ce,iterate:Ee,streamIn:X,isGeneratorHook:xe,read(x,h){try{return g(()=>e.vmRead(x,h))}catch(T){throw le(T)}},wrapMethod:se,blamedWalk:y,signalFrom:ie,makeSignal:()=>{let{signal:x,abort:h}=V.makeSignal();return{signal:x,abort:(T)=>g(()=>h(ge(T)))}},copyMatcher:N,stamped:g,framed:m,compileWasm:ho}),p?.aborted===!0)throw new Ue(`${i}: unloaded while its module loaded`)}catch(x){throw ct(),x}function ct(){Z?.dispose(),u=!0;for(let x of w.values())cn(x);w.clear()}function H(x){let h=XLi(x),{signal:T,abort:j}=V.makeSignal();return $d(x.signal,{abort:(B)=>g(()=>j(ge(B)))}),{signal:T,is:d5(se(x.is)),event:x.event,origin:U(x.origin),trace:se(()=>Me(x.trace)),budget:se(()=>U(x.budget)),caught:h&&{...h,error:U(h.error)}}}return{activation:mt,invoke:ce,invokeSync:Q,applyIn:re,cloneIn:U,argumentFor:(x,h)=>{let T=ue(x);return Z?.given(h,T)??T},seated:Z?.seated,freezeForNext:Tve,leaving:K,nextFor:(x,h)=>{let T=h==="ui.resolve",B=h==="engine.create"&&a!==void 0?(q)=>g(()=>bi(q,P,y)):P,D=(q,te)=>T?ye(q,xi(te)):B(q);function fe(q,te){async function G(ze){let Ge=ee(ze);return D(await k(te(Ge)),Ge)}return Z?.call({event:h,passed:q,next:x},G)??G(q)}return N0t({...H(x),call:se((q)=>fe(q,x)),to:se((q,...te)=>fe(q,(G)=>nyr(G,x,te.map(P))))})},streamNextFor:(x)=>{function h(T,j){let B=(D)=>j(P(D));return X(Z?.stream({event:x.event,passed:T,next:x},B)??B(T))}return JLi({...H(x),call:se((T)=>h(T,x)),to:se((T,...j)=>h(T,(B)=>vpl(B,x,j.map(P))))})},storeResolved:he.store,dispose:()=>{ct(),mt.dispose()},opFailureOf:(x)=>DAs(Te,x),ownsValue:A}}

// --- Ot (offset 176561302) ---
function Ot(x,h){let T=ge(h);if(typeof T!=="object"||!T)return T;return Te.set(T,{plugin:i,op:x,message:d(h)}),u?Z6n(T,Te.get(T)):T}let St=ne(async(...x)=>{let[h,T,j]=x,B;try{B=ie(j);let D=(fe)=>r(h,Y(h,fe),B?.signal);return P(await k(Z?.call({event:h,passed:T},D)??D(T)))}catch(D){throw Ot(h,D)}finally{B?.unlink()}}),ho=we&&ne(async(x)=>{try{let{bytes:h}=await k(r(j_e,typeof x==="string"?{path:x}:{bytes:we.copyOf(x)})),T=await k(WRo(i,h,we.compile).finally(()=>ayr(a?.view)));if(u)throw V_e(i);return T}catch(h){throw Ot(j_e,h)}}),At=(...x)=>{let[h,T,j,B]=x,D=ie(j),fe=(G)=>f(h,Y(h,G),D?.signal,B),q=Z?.stream({event:h,passed:T},fe)??fe(T);async function*te(){try{return yield*q}catch(G){throw u?Z6n(G,ZCs(i,h,d(G))):G}finally{D?.unlink()}}return X(A6n(c5(te),()=>{D?.unlink(),q.return(void 0).catch(()=>{return})}))};function pt(x){let h=x?"setInterval":"setTimeout";return d5(se((T,j,...B)=>{if(typeof T!=="function")throw new Ue(`${i}: ${h} takes a function`);if(u)throw new Ue(`${i}: ${h}: its environment was unloaded`);let D=MAs(j)?Math.min(j,2147483647):0,fe=++v,q=wi({pluginName:i,api:h,invoke:(G,ze)=>(ayr(a?.view),x?It(()=>ce(G,ze)):ce(G,ze)),fn:T,args:B}),te=x?setInterval(Do,D,q):setTimeout(Nm,D,{timers:w,id:fe,fire:q});return w.set(fe,{handle:te,repeat:x}),fe}))}let Ht=d5(se((x)=>{if(typeof x!=="number")return;let h=w.get(x);if(h)w.delete(x),cn(h)}));if(s)Object.assign(R,{setTimeout:pt(!1),setInterval:pt(!0),clearTimeout:Ht,clearInterval:Ht,console:Bic(se,`[${i}]`,{isBindable:we!==void 0})});let ft={...t,options:P(t.options)},Rt=(x)=>e.vmFresh?.(x)??Object(P(x?[]:{}));p?.addEventListener("abort",ct,{once:!0});let mt;try{if(mt=await zic({loaded:await n(g),args:ft,host:St,hostStream:At,resolvedTable:he.read,fresh:Rt,invoke:ce,iterate:Ee,streamIn:X,isGeneratorHook:xe,read(x,h){try{return g(()=>e.vmRead(x,h))}catch(T){throw le(T)}},wrapMethod:se,blamedWalk:y,signalFrom:ie,makeSignal:()=>{let{signal:x,abort:h}=V.makeSignal();return{signal:x,abort:(T)=>g(()=>h(ge(T)))}},copyMatcher:N,stamped:g,framed:m,compileWasm:ho}),p?.aborted===!0)throw new Ue(`${i}: unloaded while its module loaded`)}catch(x){throw ct(),x}function ct(){Z?.dispose(),u=!0;for(let x of w.values())cn(x);w.clear()}function H(x){let h=XLi(x),{signal:T,abort:j}=V.makeSignal();return $d(x.signal,{abort:(B)=>g(()=>j(ge(B)))}),{signal:T,is:d5(se(x.is)),event:x.event,origin:U(x.origin),trace:se(()=>Me(x.trace)),budget:se(()=>U(x.budget)),caught:h&&{...h,error:U(h.error)}}}return{activation:mt,invoke:ce,invokeSync:Q,applyIn:re,cloneIn:U,argumentFor:(x,h)=>{let T=ue(x);return Z?.given(h,T)??T},seated:Z?.seated,freezeForNext:Tve,leaving:K,nextFor:(x,h)=>{let T=h==="ui.resolve",B=h==="engine.create"&&a!==void 0?(q)=>g(()=>bi(q,P,y)):P,D=(q,te)=>T?ye(q,xi(te)):B(q);function fe(q,te){async function G(ze){let Ge=ee(ze);return D(await k(te(Ge)),Ge)}return Z?.call({event:h,passed:q,next:x},G)??G(q)}return N0t({...H(x),call:se((q)=>fe(q,x)),to:se((q,...te)=>fe(q,(G)=>nyr(G,x,te.map(P))))})},streamNextFor:(x)=>{function h(T,j){let B=(D)=>j(P(D));return X(Z?.stream({event:x.event,passed:T,next:x},B)??B(T))}return JLi({...H(x),call:se((T)=>h(T,x)),to:se((T,...j)=>h(T,(B)=>vpl(B,x,j.map(P))))})},storeResolved:he.store,dispose:()=>{ct(),mt.dispose()},opFailureOf:(x)=>DAs(Te,x),ownsValue:A}}

// --- pt (offset 176562124) ---
function pt(x){let h=x?"setInterval":"setTimeout";return d5(se((T,j,...B)=>{if(typeof T!=="function")throw new Ue(`${i}: ${h} takes a function`);if(u)throw new Ue(`${i}: ${h}: its environment was unloaded`);let D=MAs(j)?Math.min(j,2147483647):0,fe=++v,q=wi({pluginName:i,api:h,invoke:(G,ze)=>(ayr(a?.view),x?It(()=>ce(G,ze)):ce(G,ze)),fn:T,args:B}),te=x?setInterval(Do,D,q):setTimeout(Nm,D,{timers:w,id:fe,fire:q});return w.set(fe,{handle:te,repeat:x}),fe}))}let Ht=d5(se((x)=>{if(typeof x!=="number")return;let h=w.get(x);if(h)w.delete(x),cn(h)}));if(s)Object.assign(R,{setTimeout:pt(!1),setInterval:pt(!0),clearTimeout:Ht,clearInterval:Ht,console:Bic(se,`[${i}]`,{isBindable:we!==void 0})});let ft={...t,options:P(t.options)},Rt=(x)=>e.vmFresh?.(x)??Object(P(x?[]:{}));p?.addEventListener("abort",ct,{once:!0});let mt;try{if(mt=await zic({loaded:await n(g),args:ft,host:St,hostStream:At,resolvedTable:he.read,fresh:Rt,invoke:ce,iterate:Ee,streamIn:X,isGeneratorHook:xe,read(x,h){try{return g(()=>e.vmRead(x,h))}catch(T){throw le(T)}},wrapMethod:se,blamedWalk:y,signalFrom:ie,makeSignal:()=>{let{signal:x,abort:h}=V.makeSignal();return{signal:x,abort:(T)=>g(()=>h(ge(T)))}},copyMatcher:N,stamped:g,framed:m,compileWasm:ho}),p?.aborted===!0)throw new Ue(`${i}: unloaded while its module loaded`)}catch(x){throw ct(),x}function ct(){Z?.dispose(),u=!0;for(let x of w.values())cn(x);w.clear()}function H(x){let h=XLi(x),{signal:T,abort:j}=V.makeSignal();return $d(x.signal,{abort:(B)=>g(()=>j(ge(B)))}),{signal:T,is:d5(se(x.is)),event:x.event,origin:U(x.origin),trace:se(()=>Me(x.trace)),budget:se(()=>U(x.budget)),caught:h&&{...h,error:U(h.error)}}}return{activation:mt,invoke:ce,invokeSync:Q,applyIn:re,cloneIn:U,argumentFor:(x,h)=>{let T=ue(x);return Z?.given(h,T)??T},seated:Z?.seated,freezeForNext:Tve,leaving:K,nextFor:(x,h)=>{let T=h==="ui.resolve",B=h==="engine.create"&&a!==void 0?(q)=>g(()=>bi(q,P,y)):P,D=(q,te)=>T?ye(q,xi(te)):B(q);function fe(q,te){async function G(ze){let Ge=ee(ze);return D(await k(te(Ge)),Ge)}return Z?.call({event:h,passed:q,next:x},G)??G(q)}return N0t({...H(x),call:se((q)=>fe(q,x)),to:se((q,...te)=>fe(q,(G)=>nyr(G,x,te.map(P))))})},streamNextFor:(x)=>{function h(T,j){let B=(D)=>j(P(D));return X(Z?.stream({event:x.event,passed:T,next:x},B)??B(T))}return JLi({...H(x),call:se((T)=>h(T,x)),to:se((T,...j)=>h(T,(B)=>vpl(B,x,j.map(P))))})},storeResolved:he.store,dispose:()=>{ct(),mt.dispose()},opFailureOf:(x)=>DAs(Te,x),ownsValue:A}}

// --- ct (offset 176563442) ---
function ct(){Z?.dispose(),u=!0;for(let x of w.values())cn(x);w.clear()}function H(x){let h=XLi(x),{signal:T,abort:j}=V.makeSignal();return $d(x.signal,{abort:(B)=>g(()=>j(ge(B)))}),{signal:T,is:d5(se(x.is)),event:x.event,origin:U(x.origin),trace:se(()=>Me(x.trace)),budget:se(()=>U(x.budget)),caught:h&&{...h,error:U(h.error)}}}return{activation:mt,invoke:ce,invokeSync:Q,applyIn:re,cloneIn:U,argumentFor:(x,h)=>{let T=ue(x);return Z?.given(h,T)??T},seated:Z?.seated,freezeForNext:Tve,leaving:K,nextFor:(x,h)=>{let T=h==="ui.resolve",B=h==="engine.create"&&a!==void 0?(q)=>g(()=>bi(q,P,y)):P,D=(q,te)=>T?ye(q,xi(te)):B(q);function fe(q,te){async function G(ze){let Ge=ee(ze);return D(await k(te(Ge)),Ge)}return Z?.call({event:h,passed:q,next:x},G)??G(q)}return N0t({...H(x),call:se((q)=>fe(q,x)),to:se((q,...te)=>fe(q,(G)=>nyr(G,x,te.map(P))))})},streamNextFor:(x)=>{function h(T,j){let B=(D)=>j(P(D));return X(Z?.stream({event:x.event,passed:T,next:x},B)??B(T))}return JLi({...H(x),call:se((T)=>h(T,x)),to:se((T,...j)=>h(T,(B)=>vpl(B,x,j.map(P))))})},storeResolved:he.store,dispose:()=>{ct(),mt.dispose()},opFailureOf:(x)=>DAs(Te,x),ownsValue:A}}

// --- H (offset 176563514) ---
function H(x){let h=XLi(x),{signal:T,abort:j}=V.makeSignal();return $d(x.signal,{abort:(B)=>g(()=>j(ge(B)))}),{signal:T,is:d5(se(x.is)),event:x.event,origin:U(x.origin),trace:se(()=>Me(x.trace)),budget:se(()=>U(x.budget)),caught:h&&{...h,error:U(h.error)}}}return{activation:mt,invoke:ce,invokeSync:Q,applyIn:re,cloneIn:U,argumentFor:(x,h)=>{let T=ue(x);return Z?.given(h,T)??T},seated:Z?.seated,freezeForNext:Tve,leaving:K,nextFor:(x,h)=>{let T=h==="ui.resolve",B=h==="engine.create"&&a!==void 0?(q)=>g(()=>bi(q,P,y)):P,D=(q,te)=>T?ye(q,xi(te)):B(q);function fe(q,te){async function G(ze){let Ge=ee(ze);return D(await k(te(Ge)),Ge)}return Z?.call({event:h,passed:q,next:x},G)??G(q)}return N0t({...H(x),call:se((q)=>fe(q,x)),to:se((q,...te)=>fe(q,(G)=>nyr(G,x,te.map(P))))})},streamNextFor:(x)=>{function h(T,j){let B=(D)=>j(P(D));return X(Z?.stream({event:x.event,passed:T,next:x},B)??B(T))}return JLi({...H(x),call:se((T)=>h(T,x)),to:se((T,...j)=>h(T,(B)=>vpl(B,x,j.map(P))))})},storeResolved:he.store,dispose:()=>{ct(),mt.dispose()},opFailureOf:(x)=>DAs(Te,x),ownsValue:A}}

// --- fe (offset 176564065) ---
function fe(q,te){async function G(ze){let Ge=ee(ze);return D(await k(te(Ge)),Ge)}return Z?.call({event:h,passed:q,next:x},G)??G(q)}return N0t({...H(x),call:se((q)=>fe(q,x)),to:se((q,...te)=>fe(q,(G)=>nyr(G,x,te.map(P))))})}

// --- G (offset 176564089) ---
function G(ze){let Ge=ee(ze);return D(await k(te(Ge)),Ge)}return Z?.call({event:h,passed:q,next:x},G)??G(q)}

// --- h (offset 176564310) ---
function h(T,j){let B=(D)=>j(P(D));return X(Z?.stream({event:x.event,passed:T,next:x},B)??B(T))}return JLi({...H(x),call:se((T)=>h(T,x)),to:se((T,...j)=>h(T,(B)=>vpl(B,x,j.map(P))))})}

// --- w (offset 176566335) ---
function w(A,N){if(A===d$e)return u;let P=e.virtual?.get(A);if(P)return P;let U=g.get(cyr(A,cr(N.identifier))),M=U===void 0?void 0:l.get(U);if(!nKe(A))throw R8t(i,A,it(p,N.identifier)||N.identifier);if(U!==void 0&&M!==void 0)return E(U,M);if(t.sealed!==void 0||t.isOriginCopy===!0)throw R8t(i,A,it(p,N.identifier)||N.identifier);let J=await Xml({spelled:A,importer:N.identifier,root:p,pluginName:i},l,new Map);return l.set(J.file,J.source),c.add(J.file),E(J.file,J.source)}let v=new Map;function R(A){if(A.status==="unlinked")v.set(A.identifier,I(A).then(()=>o(()=>A.evaluate(n))));return v.get(A.identifier)}async function I(A){let N=new Set([A.identifier]);try{await A.link(async(P,U)=>{let M=await w(P,U);return N.add(M.identifier),M})}catch(P){if(!ur(P))throw P;let U=new at.SyntheticModule([],()=>{return},{context:r});for(let[M,J]of f)try{if(N.has(M))await new at.SourceTextModule(J,{context:r}).link(()=>U)}catch(de){if(ur(de))throw Ri(i,p,M,P)}throw new Ue(`${i}: ${it(p,A.identifier)}: the engine ran out of stack linking the file and its imports (code nested too deep, or a chain of imports too long): ${P.message}`)}}function O(A){if(A.status==="errored")throw A.error;if(A.status==="linked"){let N=o(()=>A.evaluate(n));return v.set(A.identifier,N),N}return}let E=(A,N)=>m.get(A)??L(A,N);function L(A,N){let P=!s||c.has(A),U;try{U=tHt(A,N)}catch(ne){throw!P&&ne instanceof Ue?new Ue(`${i}: ${it(p,A)} does not compile: `+ne.message):ne}let M=qpl(U,A,p),J=e.wasmFiles===void 0?M:y0i(M,A,p,e.wasmFiles),de=P?NAs(UAs(A,J,i)):void 0;if(de!==void 0)throw de;try{let ne=new at.SourceTextModule(J,{context:r,identifier:A,initializeImportMeta:(V)=>{Object.assign(V,h0i(A))},importModuleDynamically:y});return m.set(A,ne),f.set(A,J),ne}catch(ne){throw ur(ne)?Ri(i,p,A,ne):ne}}return{async load(A,N){let P=cr(A);l.set(P,N);let U=E(P,N);await R(U),await O(U);let M=U.namespace;if(Reflect.ownKeys(M).includes("then"))throw new Ue(`${i}: ${it(p,P)} exports the name "then" (its own, or through an export *), which no entry module may: rename the export`);return M}}}

// --- R (offset 176566822) ---
function R(A){if(A.status==="unlinked")v.set(A.identifier,I(A).then(()=>o(()=>A.evaluate(n))));return v.get(A.identifier)}async function I(A){let N=new Set([A.identifier]);try{await A.link(async(P,U)=>{let M=await w(P,U);return N.add(M.identifier),M})}catch(P){if(!ur(P))throw P;let U=new at.SyntheticModule([],()=>{return},{context:r});for(let[M,J]of f)try{if(N.has(M))await new at.SourceTextModule(J,{context:r}).link(()=>U)}catch(de){if(ur(de))throw Ri(i,p,M,P)}throw new Ue(`${i}: ${it(p,A.identifier)}: the engine ran out of stack linking the file and its imports (code nested too deep, or a chain of imports too long): ${P.message}`)}}function O(A){if(A.status==="errored")throw A.error;if(A.status==="linked"){let N=o(()=>A.evaluate(n));return v.set(A.identifier,N),N}return}let E=(A,N)=>m.get(A)??L(A,N);function L(A,N){let P=!s||c.has(A),U;try{U=tHt(A,N)}catch(ne){throw!P&&ne instanceof Ue?new Ue(`${i}: ${it(p,A)} does not compile: `+ne.message):ne}let M=qpl(U,A,p),J=e.wasmFiles===void 0?M:y0i(M,A,p,e.wasmFiles),de=P?NAs(UAs(A,J,i)):void 0;if(de!==void 0)throw de;try{let ne=new at.SourceTextModule(J,{context:r,identifier:A,initializeImportMeta:(V)=>{Object.assign(V,h0i(A))},importModuleDynamically:y});return m.set(A,ne),f.set(A,J),ne}catch(ne){throw ur(ne)?Ri(i,p,A,ne):ne}}return{async load(A,N){let P=cr(A);l.set(P,N);let U=E(P,N);await R(U),await O(U);let M=U.namespace;if(Reflect.ownKeys(M).includes("then"))throw new Ue(`${i}: ${it(p,P)} exports the name "then" (its own, or through an export *), which no entry module may: rename the export`);return M}}}

// --- I (offset 176566950) ---
function I(A){let N=new Set([A.identifier]);try{await A.link(async(P,U)=>{let M=await w(P,U);return N.add(M.identifier),M})}catch(P){if(!ur(P))throw P;let U=new at.SyntheticModule([],()=>{return},{context:r});for(let[M,J]of f)try{if(N.has(M))await new at.SourceTextModule(J,{context:r}).link(()=>U)}catch(de){if(ur(de))throw Ri(i,p,M,P)}throw new Ue(`${i}: ${it(p,A.identifier)}: the engine ran out of stack linking the file and its imports (code nested too deep, or a chain of imports too long): ${P.message}`)}}function O(A){if(A.status==="errored")throw A.error;if(A.status==="linked"){let N=o(()=>A.evaluate(n));return v.set(A.identifier,N),N}return}let E=(A,N)=>m.get(A)??L(A,N);function L(A,N){let P=!s||c.has(A),U;try{U=tHt(A,N)}catch(ne){throw!P&&ne instanceof Ue?new Ue(`${i}: ${it(p,A)} does not compile: `+ne.message):ne}let M=qpl(U,A,p),J=e.wasmFiles===void 0?M:y0i(M,A,p,e.wasmFiles),de=P?NAs(UAs(A,J,i)):void 0;if(de!==void 0)throw de;try{let ne=new at.SourceTextModule(J,{context:r,identifier:A,initializeImportMeta:(V)=>{Object.assign(V,h0i(A))},importModuleDynamically:y});return m.set(A,ne),f.set(A,J),ne}catch(ne){throw ur(ne)?Ri(i,p,A,ne):ne}}return{async load(A,N){let P=cr(A);l.set(P,N);let U=E(P,N);await R(U),await O(U);let M=U.namespace;if(Reflect.ownKeys(M).includes("then"))throw new Ue(`${i}: ${it(p,P)} exports the name "then" (its own, or through an export *), which no entry module may: rename the export`);return M}}}

// --- O (offset 176567463) ---
function O(A){if(A.status==="errored")throw A.error;if(A.status==="linked"){let N=o(()=>A.evaluate(n));return v.set(A.identifier,N),N}return}let E=(A,N)=>m.get(A)??L(A,N);function L(A,N){let P=!s||c.has(A),U;try{U=tHt(A,N)}catch(ne){throw!P&&ne instanceof Ue?new Ue(`${i}: ${it(p,A)} does not compile: `+ne.message):ne}let M=qpl(U,A,p),J=e.wasmFiles===void 0?M:y0i(M,A,p,e.wasmFiles),de=P?NAs(UAs(A,J,i)):void 0;if(de!==void 0)throw de;try{let ne=new at.SourceTextModule(J,{context:r,identifier:A,initializeImportMeta:(V)=>{Object.assign(V,h0i(A))},importModuleDynamically:y});return m.set(A,ne),f.set(A,J),ne}catch(ne){throw ur(ne)?Ri(i,p,A,ne):ne}}return{async load(A,N){let P=cr(A);l.set(P,N);let U=E(P,N);await R(U),await O(U);let M=U.namespace;if(Reflect.ownKeys(M).includes("then"))throw new Ue(`${i}: ${it(p,P)} exports the name "then" (its own, or through an export *), which no entry module may: rename the export`);return M}}}

// --- L (offset 176567634) ---
function L(A,N){let P=!s||c.has(A),U;try{U=tHt(A,N)}catch(ne){throw!P&&ne instanceof Ue?new Ue(`${i}: ${it(p,A)} does not compile: `+ne.message):ne}let M=qpl(U,A,p),J=e.wasmFiles===void 0?M:y0i(M,A,p,e.wasmFiles),de=P?NAs(UAs(A,J,i)):void 0;if(de!==void 0)throw de;try{let ne=new at.SourceTextModule(J,{context:r,identifier:A,initializeImportMeta:(V)=>{Object.assign(V,h0i(A))},importModuleDynamically:y});return m.set(A,ne),f.set(A,J),ne}catch(ne){throw ur(ne)?Ri(i,p,A,ne):ne}}return{async load(A,N){let P=cr(A);l.set(P,N);let U=E(P,N);await R(U),await O(U);let M=U.namespace;if(Reflect.ownKeys(M).includes("then"))throw new Ue(`${i}: ${it(p,P)} exports the name "then" (its own, or through an export *), which no entry module may: rename the export`);return M}}}

// --- i (offset 176573802) ---
function i(p){if(typeof p==="bigint")throw new Ue(`${o} that holds a BigInt, which cannot be written out`);if(typeof p!=="object"&&typeof p!=="function")return p;if(Ul(p))throw new Ue(`${t}: returned a drawing that holds a Proxy or a vm context; an element, its props and its hover are plain objects and arrays`);if(typeof p==="function")throw new Ue(`${t}: returned a drawing with a function where plain data goes; a closure rides only in an element's onPress or onEvent`);if(p===null)return p;let m=Array.isArray(p);if(!m&&!c_(p))throw new Ue(`${t}: returned a drawing that holds an object that is not plain data (a class instance); an element, its props and its hover are plain objects and arrays`);let f=r.get(p);if(f!==void 0&&n!==void 0)return oxo(n.depth+(f.height??1/0),o),n.tallest=Math.max(n.tallest,f.height??0),s+=f.size,f.into;let c=(n?.depth??0)+1;oxo(c,o);let y=m?void 0:Object.keys(p),u=m?p.length:y?.length??0,l=m?[]:{};return n={source:p,into:l,keys:y,count:u,at:0,depth:c,tallest:0,height:void 0,size:s,below:n},r.set(p,n),s+=u,xCs(s,o),l}let a=i(e);while(n!==void 0){let p=n,{source:m,into:f,keys:c,count:y}=p,{at:u}=p;for(;u<y&&n===p;u+=1){let l=c?.[u]??String(u);if(l!=="__proto__"){let g=vt(m,l),k=typeof g==="string",w=k||typeof g==="function"&&!Ul(g)&&Bi(l),v=(c?l.length:0)+(k?g.length:0);s+=v/Nyr,f[l]=w?g:i(g)}}if(p.at=u,n===p){if(p.height=p.tallest+1,p.size=s-p.size,n=p.below,n!==void 0)n.tallest=Math.max(n.tallest,p.height)}}return xCs(s,o),a}

// --- r (offset 176579100) ---
function r(n){if(typeof n==="object"&&n!==null&&n.type==="engine")return{done:{type:"engine",ref:n.ref}};if(lo(n))return{parent:Xi(zi(n,t),t)};let i=typeof n==="object"&&!CCs(n)&&"part"in n?ko(n):n;if(mo(i))return{done:i};if(i.type==="Client")return{done:Gi(i,t)};if(i.type==="Raster")return{done:qi(i,t)};if(i.type==="Image")return{done:Vi(i,t)};let a=PAs(i);if(a!==void 0){let m="shader"in i&&Boolean(hj(i.shader));if(m&&!t.seen.has(a))throw new Ue(`${t.plugin}: returned a Shader it did not draw; a render hook may keep the one next(e) returned and change its values, not which plugin or module it names`);if(!m&&t.mayDrawShader!==!0)throw new Ue(`${t.plugin}: returned a Shader that next(e) did not hand it, and its source never names Shader; name it there so that claude plugin validate lists it`);if(!m)return{parent:{...i,shader:{plugin:t.plugin}}}}if(CCs(i)){let m=hj("part"in i?i.part:void 0),f=typeof m==="string"&&t.seen.has(yo(i.props.key,m));return{done:T6n(i,f?m:t.plugin)}}return i.type==="Button"||!bxo(i)?{parent:i}:{done:o(i)}}function o(n){if(!bxo(n))return n;let{press:s,onPress:i,onEvent:a}=n,p=n.type==="Button"?i:a;if(typeof s!=="object"||s===null)return n;let{handle:f,plugin:c}=s;if(typeof f!=="number")return n;let u=c!==""?t.secrets?.get(syr(String(c),f)):t.mayAskSecret&&Opl(Object.getOwnPropertyDescriptor(Object(p),"asked")?.value,t.plugin),l={...n.props,type:n.type},g={...Object(u),type:"Input"};if((W_e(l)??W_e(g))!==void 0&&Object.keys({...g,...l}).some((O)=>Object(g)[O]!==Object(l)[O]))return{type:"Box",children:[]};if(c===""){if(typeof p!=="function")throw new Ue(`${t.plugin}: ${Qi[n.type]}`);return t.take(f,p),Ji(n,t.plugin,f)}if(typeof c!=="string"||!t.seen.has(syr(c,f)))throw new Ue(`${t.plugin}: returned ${Yi[n.type]} it did not draw (${String(c)}#${f}); a render hook may keep the ones next(e) returned, not address another plugin's`);let{hover:v}=n,R=K0t(v);if(R!==void 0&&c!==t.plugin)go(t,{plugin:c,scope:R},n.type);return n}return ryr(e,r,o)}

// --- o (offset 176580145) ---
function o(n){if(!bxo(n))return n;let{press:s,onPress:i,onEvent:a}=n,p=n.type==="Button"?i:a;if(typeof s!=="object"||s===null)return n;let{handle:f,plugin:c}=s;if(typeof f!=="number")return n;let u=c!==""?t.secrets?.get(syr(String(c),f)):t.mayAskSecret&&Opl(Object.getOwnPropertyDescriptor(Object(p),"asked")?.value,t.plugin),l={...n.props,type:n.type},g={...Object(u),type:"Input"};if((W_e(l)??W_e(g))!==void 0&&Object.keys({...g,...l}).some((O)=>Object(g)[O]!==Object(l)[O]))return{type:"Box",children:[]};if(c===""){if(typeof p!=="function")throw new Ue(`${t.plugin}: ${Qi[n.type]}`);return t.take(f,p),Ji(n,t.plugin,f)}if(typeof c!=="string"||!t.seen.has(syr(c,f)))throw new Ue(`${t.plugin}: returned ${Yi[n.type]} it did not draw (${String(c)}#${f}); a render hook may keep the ones next(e) returned, not address another plugin's`);let{hover:v}=n,R=K0t(v);if(R!==void 0&&c!==t.plugin)go(t,{plugin:c,scope:R},n.type);return n}return ryr(e,r,o)}

// --- v (offset 176589723) ---
function v(a,S){h(a);let H=S(),O=a!==void 0&&typeof H==="object"&&H!==null;if(O)Bml(H,new Set((c_(H)?Object.values(H):[]).filter((E)=>c_(E)&&o.has(E))));if(O&&Object.isFrozen(H))o.set(H,a);return H}function g(a,S){if(!c.has(a)){let H=[...m].filter(([,O])=>O.name===a);c.set(a,H.length===1?H[0]?.[0]:void 0)}return v(c.get(a),S)}try{return n((a)=>(h(a?o.get(a):void 0),a!==void 0&&s.has(a)),g,(a)=>{let S=v(t,a);if(o.has(S))s.add(S);return S})}finally{Atomics.store(f,x6n,i)}}

// --- g (offset 176589921) ---
function g(a,S){if(!c.has(a)){let H=[...m].filter(([,O])=>O.name===a);c.set(a,H.length===1?H[0]?.[0]:void 0)}return v(c.get(a),S)}try{return n((a)=>(h(a?o.get(a):void 0),a!==void 0&&s.has(a)),g,(a)=>{let S=v(t,a);if(o.has(S))s.add(S);return S})}finally{Atomics.store(f,x6n,i)}}

// --- f (offset 176590503) ---
function f(c,h,v){let g=t.invokeSync(c,v);if(m!==!0){let a=Uic(g),S=a.length===0?[]:Uic({type:"Shader",props:t.cloneIn(v)});if(a.some((H)=>!S.includes(H)))throw new Ue(`${l}: its ui.resolve hook's ${h} built a Shader it was not given, and its source never names Shader; name it there so that claude plugin validate lists it`)}return g}let i=Object.create(null);for(let c of Reflect.ownKeys(s)){if(typeof c!=="string"||c==="then"||c==="__proto__")continue;let h=Reflect.getOwnPropertyDescriptor(s,c);if(h?.enumerable!==!0)continue;let v=h.value,g=!Ul(v)&&typeof v==="function",a=g&&z6n.nameOf(v)===c;i[c]=!g?void 0:a?v:(S)=>$Ec(e.stamp,()=>Bpl(e.stamp,[...ue(e),n],()=>f(v,c,S)))}return i}

// --- Y (offset 176594276) ---
function Y(p,y,w){return l!==void 0?Ee(e,g,{result:p,resolver:l,plugin:a,mayDrawShader:E}):n==="ui.render"?Oe(e,{environmentId:s,name:a,result:p,component:Object(w).component,mayDrawShader:E,mayAskSecret:N.namesSecret,isVouched:K},y):g.leaving(p,n)}function X(p,{seen:y,groups:w,parts:R,counted:F,secrets:z}){function _(x){if(n==="ui.render"&&x!==null&&$ic(x)&&!F.has(Object(x))){F.add(Object(x));let I=q2e(x);for(let k of ait(x,I)){let A=syr(k.plugin,k.handle);if(y.add(A),k.secret)z.set(A,k.secret)}for(let k of oyr(x,I))y.add(xpl(k));for(let k of PEc(x,I))y.add(Ipl(k));for(let k of CEc(x,I))y.add(Ppl(k));for(let k of REc(x,I))y.add(k);for(let k of I){let A=PAs(k);if(A!==void 0)y.add(A)}for(let k of AEc(x,I)){let A=xAs(k);w.set(A,(w.get(A)??0)+1)}for(let k of xEc(x,I))R.set(k,(R.get(k)??0)+1)}return x}return{own:g.nextFor(N0t({call:async(x)=>(g.freezeForNext(sSr(x,a)),_(await p(x))),to:async(x,...j)=>(g.freezeForNext(sSr(x,a)),ne(C(e,s),j,t),_(await nyr(x,p,j))),signal:p.signal,is:p.is,event:p.event,origin:p.origin,trace:()=>p.trace,budget:()=>p.budget,caught:XLi(p)}),n),noted:_}}let r=re({environment:g,name:a,event:n});async function u(p,y,w){let R=TEc(),F=n==="session.start"&&L!==void 0?U.starting(()=>e.hooked?.(s,U.registered)):void 0,z=F&&$d(w.signal,{abort:F}),_=()=>!1;try{let P=r(y,w.signal),{own:x,noted:j}=X(w,R);_=()=>W?.isCaught?.(x.signal)===!0;let I=n==="ui.render"?e.handing.run(j,p,P,x):p(P,x);return Y(await I,R,y)}catch(P){throw Fe(n,y,P,_())}finally{z?.(),F?.()}}async function T(p,y,w){if(c?.(s,y),p.called)await w(y).then(void 0,()=>{return});throw new Ue(p.reason)}return{name:a,environmentId:s,tier:S,...K&&{isVouched:K},...!1,...O&&{answersForEngine:O},...t.isToolBody===!0&&{isToolBody:()=>!0},applied:g.applyIn,...B&&{catch:async(p,y)=>{let w=await u(B,p,y);if(w!==void 0)i?.(s);return w}},...h&&{withheld:h},run:(p,y)=>f===void 0?u(q,p,y):T(f,p,y)}}

// --- X (offset 176594525) ---
function X(p,{seen:y,groups:w,parts:R,counted:F,secrets:z}){function _(x){if(n==="ui.render"&&x!==null&&$ic(x)&&!F.has(Object(x))){F.add(Object(x));let I=q2e(x);for(let k of ait(x,I)){let A=syr(k.plugin,k.handle);if(y.add(A),k.secret)z.set(A,k.secret)}for(let k of oyr(x,I))y.add(xpl(k));for(let k of PEc(x,I))y.add(Ipl(k));for(let k of CEc(x,I))y.add(Ppl(k));for(let k of REc(x,I))y.add(k);for(let k of I){let A=PAs(k);if(A!==void 0)y.add(A)}for(let k of AEc(x,I)){let A=xAs(k);w.set(A,(w.get(A)??0)+1)}for(let k of xEc(x,I))R.set(k,(R.get(k)??0)+1)}return x}return{own:g.nextFor(N0t({call:async(x)=>(g.freezeForNext(sSr(x,a)),_(await p(x))),to:async(x,...j)=>(g.freezeForNext(sSr(x,a)),ne(C(e,s),j,t),_(await nyr(x,p,j))),signal:p.signal,is:p.is,event:p.event,origin:p.origin,trace:()=>p.trace,budget:()=>p.budget,caught:XLi(p)}),n),noted:_}}let r=re({environment:g,name:a,event:n});async function u(p,y,w){let R=TEc(),F=n==="session.start"&&L!==void 0?U.starting(()=>e.hooked?.(s,U.registered)):void 0,z=F&&$d(w.signal,{abort:F}),_=()=>!1;try{let P=r(y,w.signal),{own:x,noted:j}=X(w,R);_=()=>W?.isCaught?.(x.signal)===!0;let I=n==="ui.render"?e.handing.run(j,p,P,x):p(P,x);return Y(await I,R,y)}catch(P){throw Fe(n,y,P,_())}finally{z?.(),F?.()}}async function T(p,y,w){if(c?.(s,y),p.called)await w(y).then(void 0,()=>{return});throw new Ue(p.reason)}return{name:a,environmentId:s,tier:S,...K&&{isVouched:K},...!1,...O&&{answersForEngine:O},...t.isToolBody===!0&&{isToolBody:()=>!0},applied:g.applyIn,...B&&{catch:async(p,y)=>{let w=await u(B,p,y);if(w!==void 0)i?.(s);return w}},...h&&{withheld:h},run:(p,y)=>f===void 0?u(q,p,y):T(f,p,y)}}

// --- _ (offset 176594585) ---
function _(x){if(n==="ui.render"&&x!==null&&$ic(x)&&!F.has(Object(x))){F.add(Object(x));let I=q2e(x);for(let k of ait(x,I)){let A=syr(k.plugin,k.handle);if(y.add(A),k.secret)z.set(A,k.secret)}for(let k of oyr(x,I))y.add(xpl(k));for(let k of PEc(x,I))y.add(Ipl(k));for(let k of CEc(x,I))y.add(Ppl(k));for(let k of REc(x,I))y.add(k);for(let k of I){let A=PAs(k);if(A!==void 0)y.add(A)}for(let k of AEc(x,I)){let A=xAs(k);w.set(A,(w.get(A)??0)+1)}for(let k of xEc(x,I))R.set(k,(R.get(k)??0)+1)}return x}return{own:g.nextFor(N0t({call:async(x)=>(g.freezeForNext(sSr(x,a)),_(await p(x))),to:async(x,...j)=>(g.freezeForNext(sSr(x,a)),ne(C(e,s),j,t),_(await nyr(x,p,j))),signal:p.signal,is:p.is,event:p.event,origin:p.origin,trace:()=>p.trace,budget:()=>p.budget,caught:XLi(p)}),n),noted:_}}

// --- u (offset 176595416) ---
function u(p,y,w){let R=TEc(),F=n==="session.start"&&L!==void 0?U.starting(()=>e.hooked?.(s,U.registered)):void 0,z=F&&$d(w.signal,{abort:F}),_=()=>!1;try{let P=r(y,w.signal),{own:x,noted:j}=X(w,R);_=()=>W?.isCaught?.(x.signal)===!0;let I=n==="ui.render"?e.handing.run(j,p,P,x):p(P,x);return Y(await I,R,y)}catch(P){throw Fe(n,y,P,_())}finally{z?.(),F?.()}}async function T(p,y,w){if(c?.(s,y),p.called)await w(y).then(void 0,()=>{return});throw new Ue(p.reason)}return{name:a,environmentId:s,tier:S,...K&&{isVouched:K},...!1,...O&&{answersForEngine:O},...t.isToolBody===!0&&{isToolBody:()=>!0},applied:g.applyIn,...B&&{catch:async(p,y)=>{let w=await u(B,p,y);if(w!==void 0)i?.(s);return w}},...h&&{withheld:h},run:(p,y)=>f===void 0?u(q,p,y):T(f,p,y)}}

// --- T (offset 176595779) ---
function T(p,y,w){if(c?.(s,y),p.called)await w(y).then(void 0,()=>{return});throw new Ue(p.reason)}return{name:a,environmentId:s,tier:S,...K&&{isVouched:K},...!1,...O&&{answersForEngine:O},...t.isToolBody===!0&&{isToolBody:()=>!0},applied:g.applyIn,...B&&{catch:async(p,y)=>{let w=await u(B,p,y);if(w!==void 0)i?.(s);return w}},...h&&{withheld:h},run:(p,y)=>f===void 0?u(q,p,y):T(f,p,y)}}

// --- h (offset 176598586) ---
function h(g){return m.streamNextFor(JLi({...TAs(g),...!1,call:(a)=>(m.freezeForNext(sSr(a,f)),se(o,g(a),g.signal)),to:(a,...S)=>(m.freezeForNext(sSr(a,f)),ne(C(e,o),S,t),se(o,vpl(a,g,S),g.signal))}))}let v=(g,a)=>dSn(a,(S)=>e.framing.run({environmentId:o,registration:g},S));return m.activation.registrations.streamClauses(s,n).map((g)=>{if(g.kind==="value")return MEc(Z(e,t,g.hook),(O,N)=>se(o,O,N));let{registration:a}=g,S=(O)=>async(N,E)=>v(a,await O(c(N,E.signal),h(E))),H=g.catch;return{name:f,environmentId:o,tier:i,...!1,run:S(g.open),...H!==void 0&&{catch:S(H)}}})}

// --- L (offset 176599862) ---
function L(r,u){let T=E.get(r);E.delete(r);let p=T?.closed?0:-r;U({callId:p,callers:[],stream:r},()=>O(T?.served,()=>{T?.controller.abort(new Ue(u)),Promise.resolve(T?.steps).then((y)=>y?.return(void 0)).catch(()=>{}).then(T?.closed)}))}function W(r){Wt(i.servingLive,r),L(r,`not answered within ${m}ms`)}async function q(r,u,T){let{id:p}=r;if(u==="ui.render")i.taking.set(p,new Set);let y,R=u==="session.start"?$t():void 0;try{return y=await v.run(p,()=>O(r,()=>S.run(R,T))),y}finally{if(R!==void 0)R.isLive=!1;ct(i,p,y)}}async function B(r,u,T){let p=new Set,y=r.event===Q?{isGiven:!1}:void 0,w=new Map,R=r.event==="ui.render"&&oml(r.payload)?ke(r.payload):void 0,F,z=[],_=f&&r.event==="command.run";try{F=await q(r,r.event,()=>aR({e:r.payload,handlers:r.environments.map((k)=>Z(i,{environmentId:k,event:r.event,raised:r.payload,...!1,leftOut:r.leftOut?.find((A)=>A.environmentId===k)?.registrations,isToolBody:r.toolBodies?.includes(k),ended:r.ended,caughtAnswered:(A)=>p.add(A),...y&&{withheld:()=>{y.isGiven=!0}},endedReached:(A,G)=>w.set(A,G)})),site:R?.site??VX(r.event,r.raise),signal:T,isHopFold:!0,trace:_?(k)=>void(z=k):void 0,bottom:(k,A,G=FRo)=>(R?.reach(k),u(k,A,G)),origin:r.origin,floors:r.floors,seal:r.seal,cutAt:r.cutAt}))}catch(k){throw y?.isGiven===!0?JCs(k,{isNoted:!0}):k}let P=[...w].find(([k])=>k===r.ended?.kept),x=P!==void 0&&!p.has(P[0])&&!It(i,r,P),j=_&&wve(z,"text",Object(F).text),I=j&&Object(j.returned).ref===void 0&&Object(j.received).args!==Object(r.payload).args;return{...R?.told(F)??{result:F},...r.ended!==void 0&&{answered:[...p]},...x&&{unmatched:!0},...y?.isGiven===!0&&{withheld:!0},...j&&!I&&{textBy:j.plugin}}}let K=(r,u)=>dSn(u,(T)=>v.run(r.id,()=>O(r,()=>S.run(void 0,T)))),Y=(r,u,T)=>c5(K(r,IAs(Vt(i,{request:r,hostNext:u,signal:T})))),X=(r)=>r;return{opFailureOf:(r)=>Array.from(c.values(),(u)=>u.environment.opFailureOf(r)).find((u)=>u!==void 0),ownsValue:(r)=>Array.from(c.values()).some((u)=>u.environment.ownsValue(r)),has:(r)=>c.has(r),async load(r,u){let T=new AbortController;h.set(r,T);let p;try{p=await l(Pt(i,r),u,{stamp:n?{view:n,environmentId:r}:void 0,signal:T.signal,hostStream:Nt(i,r),inputs:s?.(),framed:(y,w)=>g.run({environmentId:r,registration:y},w),blamedFor:()=>ue(i)[0],blamedWalk:ot(i,r)})}finally{h.delete(r)}return c.set(r,{environment:p,name:u.pluginName,tier:u.tier,isPersons:u.isPersons,isRequired:u.isRequired,nextTo:new Set(u.scan.nextTo??[]),scan:u.scan,answersForEngine:zRo(u.modulePath)}),{registered:p.activation.registrations.registered}},taken:(r,u)=>c.get(r)?.environment.activation.registrations.taken(u),unload(r){h.get(r)?.abort(),h.delete(r);let u=c.get(r);if(u){for(let[T,p]of E)if(p.environmentId===r)L(T,V_e(u.name).message);c.delete(r),i.resolving.delete(r),u.environment.dispose()}for(let T of H.keys())if(T.startsWith(V(r,0).slice(0,-1)))H.delete(T)},dispatch:B,dispatchStream:Y,link:(r)=>Z(i,X(r)),linkStreams:(r)=>fe(i,X(r)),within:q,withinSteps:K,async resolveTables(r,u){let{environment:T}=C(i,r),p=(i.resolving.get(r)??0)+1;i.resolving.set(r,p);let y=Xl(ye),w=await Promise.all(u.map(async(F)=>({surface:F.surface,component:F.component,answer:await jt(i,{environmentId:r,request:F,core:y()[F.surface]})})));if(c.get(r)?.environment===T&&i.resolving.get(r)===p)T.storeResolved(w)},build:(r,u,T)=>{C(i,r).environment.activation.finalize(u,T)},callInterface(r,{name:u,method:T,args:p},y){let{environment:w}=C(i,r),R=y?.stream,F=R!==void 0,z=void 0,_=F&&R<0?E.get(-R):void 0;if(y&&F&&_?.environmentId===r)return i.closing.set(-R,y.callId),new Promise((M)=>{_.closed=M,E.set(R,{..._,steps:void 0})}).finally(()=>{i.closing.delete(-R),E.delete(R)});let P=F&&R!==y?.callId?E.get(R):{environmentId:r,controller:new AbortController,served:y},x=y;if(P?.environmentId!==r)throw new Ue(`$.${u}.${T}: no stream is open`);if(x)i.servingLive.add(x.callId),E.set(R??x.callId,P);let I=x!==void 0&&!F&&!0&&m!==Number.POSITIVE_INFINITY?setTimeout(W,m,x.callId):void 0;function k(){if(clearTimeout(I),x)i.servingLive.delete(x.callId);if(x&&!F)E.delete(x.callId)}let{signal:A}=P.controller,G=(M)=>Bpl(n,x?.callers??[],M),ce=()=>({name:u,method:T,args:w.cloneIn(p)}),de=void 0,go=(M)=>v.exit(()=>i.handing.exit(()=>U(de??x,M))),le=()=>{return},Ne=()=>G(()=>le()??w.activation.callInterface(ce(),A)).then(de?void 0:w.leaving),Ie=async()=>{P.raced??=$Ro(new Promise((vo,Ce)=>$d(A,{abort:Ce}))),P.steps??=G(()=>le()??w.activation.openInterface(ce(),A));let M=await P.raced(P.steps);A.throwIfAborted();let ae=await P.raced(G(()=>M.next()));if(ae.done===!0)E.delete(Number(R));return{done:ae.done===!0,value:w.leaving(ae.value)}};try{return U(x,F?Ie:Ne).finally(k)}catch(M){throw k(),M}},abortCall:L,press(r,{handle:u,sent:T},p){let{environment:y}=C(i,r),w=H.get(V(r,u));if(w===void 0)return Promise.reject(new Ue(`ui.press/ui.input/ui.select: no handler is held under handle ${u}`));let R=et(T,r,p);return g.run(void 0,()=>S.run(R,O,void 0,()=>y.invoke(w,[y.cloneIn(p)]).then(()=>{return}).finally(()=>{R.isLive=!1})))},releasePresses:(r,u)=>{for(let T of u)H.delete(V(r,T))}}}

// --- W (offset 176600099) ---
function W(r){Wt(i.servingLive,r),L(r,`not answered within ${m}ms`)}async function q(r,u,T){let{id:p}=r;if(u==="ui.render")i.taking.set(p,new Set);let y,R=u==="session.start"?$t():void 0;try{return y=await v.run(p,()=>O(r,()=>S.run(R,T))),y}finally{if(R!==void 0)R.isLive=!1;ct(i,p,y)}}async function B(r,u,T){let p=new Set,y=r.event===Q?{isGiven:!1}:void 0,w=new Map,R=r.event==="ui.render"&&oml(r.payload)?ke(r.payload):void 0,F,z=[],_=f&&r.event==="command.run";try{F=await q(r,r.event,()=>aR({e:r.payload,handlers:r.environments.map((k)=>Z(i,{environmentId:k,event:r.event,raised:r.payload,...!1,leftOut:r.leftOut?.find((A)=>A.environmentId===k)?.registrations,isToolBody:r.toolBodies?.includes(k),ended:r.ended,caughtAnswered:(A)=>p.add(A),...y&&{withheld:()=>{y.isGiven=!0}},endedReached:(A,G)=>w.set(A,G)})),site:R?.site??VX(r.event,r.raise),signal:T,isHopFold:!0,trace:_?(k)=>void(z=k):void 0,bottom:(k,A,G=FRo)=>(R?.reach(k),u(k,A,G)),origin:r.origin,floors:r.floors,seal:r.seal,cutAt:r.cutAt}))}catch(k){throw y?.isGiven===!0?JCs(k,{isNoted:!0}):k}let P=[...w].find(([k])=>k===r.ended?.kept),x=P!==void 0&&!p.has(P[0])&&!It(i,r,P),j=_&&wve(z,"text",Object(F).text),I=j&&Object(j.returned).ref===void 0&&Object(j.received).args!==Object(r.payload).args;return{...R?.told(F)??{result:F},...r.ended!==void 0&&{answered:[...p]},...x&&{unmatched:!0},...y?.isGiven===!0&&{withheld:!0},...j&&!I&&{textBy:j.plugin}}}let K=(r,u)=>dSn(u,(T)=>v.run(r.id,()=>O(r,()=>S.run(void 0,T)))),Y=(r,u,T)=>c5(K(r,IAs(Vt(i,{request:r,hostNext:u,signal:T})))),X=(r)=>r;return{opFailureOf:(r)=>Array.from(c.values(),(u)=>u.environment.opFailureOf(r)).find((u)=>u!==void 0),ownsValue:(r)=>Array.from(c.values()).some((u)=>u.environment.ownsValue(r)),has:(r)=>c.has(r),async load(r,u){let T=new AbortController;h.set(r,T);let p;try{p=await l(Pt(i,r),u,{stamp:n?{view:n,environmentId:r}:void 0,signal:T.signal,hostStream:Nt(i,r),inputs:s?.(),framed:(y,w)=>g.run({environmentId:r,registration:y},w),blamedFor:()=>ue(i)[0],blamedWalk:ot(i,r)})}finally{h.delete(r)}return c.set(r,{environment:p,name:u.pluginName,tier:u.tier,isPersons:u.isPersons,isRequired:u.isRequired,nextTo:new Set(u.scan.nextTo??[]),scan:u.scan,answersForEngine:zRo(u.modulePath)}),{registered:p.activation.registrations.registered}},taken:(r,u)=>c.get(r)?.environment.activation.registrations.taken(u),unload(r){h.get(r)?.abort(),h.delete(r);let u=c.get(r);if(u){for(let[T,p]of E)if(p.environmentId===r)L(T,V_e(u.name).message);c.delete(r),i.resolving.delete(r),u.environment.dispose()}for(let T of H.keys())if(T.startsWith(V(r,0).slice(0,-1)))H.delete(T)},dispatch:B,dispatchStream:Y,link:(r)=>Z(i,X(r)),linkStreams:(r)=>fe(i,X(r)),within:q,withinSteps:K,async resolveTables(r,u){let{environment:T}=C(i,r),p=(i.resolving.get(r)??0)+1;i.resolving.set(r,p);let y=Xl(ye),w=await Promise.all(u.map(async(F)=>({surface:F.surface,component:F.component,answer:await jt(i,{environmentId:r,request:F,core:y()[F.surface]})})));if(c.get(r)?.environment===T&&i.resolving.get(r)===p)T.storeResolved(w)},build:(r,u,T)=>{C(i,r).environment.activation.finalize(u,T)},callInterface(r,{name:u,method:T,args:p},y){let{environment:w}=C(i,r),R=y?.stream,F=R!==void 0,z=void 0,_=F&&R<0?E.get(-R):void 0;if(y&&F&&_?.environmentId===r)return i.closing.set(-R,y.callId),new Promise((M)=>{_.closed=M,E.set(R,{..._,steps:void 0})}).finally(()=>{i.closing.delete(-R),E.delete(R)});let P=F&&R!==y?.callId?E.get(R):{environmentId:r,controller:new AbortController,served:y},x=y;if(P?.environmentId!==r)throw new Ue(`$.${u}.${T}: no stream is open`);if(x)i.servingLive.add(x.callId),E.set(R??x.callId,P);let I=x!==void 0&&!F&&!0&&m!==Number.POSITIVE_INFINITY?setTimeout(W,m,x.callId):void 0;function k(){if(clearTimeout(I),x)i.servingLive.delete(x.callId);if(x&&!F)E.delete(x.callId)}let{signal:A}=P.controller,G=(M)=>Bpl(n,x?.callers??[],M),ce=()=>({name:u,method:T,args:w.cloneIn(p)}),de=void 0,go=(M)=>v.exit(()=>i.handing.exit(()=>U(de??x,M))),le=()=>{return},Ne=()=>G(()=>le()??w.activation.callInterface(ce(),A)).then(de?void 0:w.leaving),Ie=async()=>{P.raced??=$Ro(new Promise((vo,Ce)=>$d(A,{abort:Ce}))),P.steps??=G(()=>le()??w.activation.openInterface(ce(),A));let M=await P.raced(P.steps);A.throwIfAborted();let ae=await P.raced(G(()=>M.next()));if(ae.done===!0)E.delete(Number(R));return{done:ae.done===!0,value:w.leaving(ae.value)}};try{return U(x,F?Ie:Ne).finally(k)}catch(M){throw k(),M}},abortCall:L,press(r,{handle:u,sent:T},p){let{environment:y}=C(i,r),w=H.get(V(r,u));if(w===void 0)return Promise.reject(new Ue(`ui.press/ui.input/ui.select: no handler is held under handle ${u}`));let R=et(T,r,p);return g.run(void 0,()=>S.run(R,O,void 0,()=>y.invoke(w,[y.cloneIn(p)]).then(()=>{return}).finally(()=>{R.isLive=!1})))},releasePresses:(r,u)=>{for(let T of u)H.delete(V(r,T))}}}

// --- q (offset 176600173) ---
function q(r,u,T){let{id:p}=r;if(u==="ui.render")i.taking.set(p,new Set);let y,R=u==="session.start"?$t():void 0;try{return y=await v.run(p,()=>O(r,()=>S.run(R,T))),y}finally{if(R!==void 0)R.isLive=!1;ct(i,p,y)}}async function B(r,u,T){let p=new Set,y=r.event===Q?{isGiven:!1}:void 0,w=new Map,R=r.event==="ui.render"&&oml(r.payload)?ke(r.payload):void 0,F,z=[],_=f&&r.event==="command.run";try{F=await q(r,r.event,()=>aR({e:r.payload,handlers:r.environments.map((k)=>Z(i,{environmentId:k,event:r.event,raised:r.payload,...!1,leftOut:r.leftOut?.find((A)=>A.environmentId===k)?.registrations,isToolBody:r.toolBodies?.includes(k),ended:r.ended,caughtAnswered:(A)=>p.add(A),...y&&{withheld:()=>{y.isGiven=!0}},endedReached:(A,G)=>w.set(A,G)})),site:R?.site??VX(r.event,r.raise),signal:T,isHopFold:!0,trace:_?(k)=>void(z=k):void 0,bottom:(k,A,G=FRo)=>(R?.reach(k),u(k,A,G)),origin:r.origin,floors:r.floors,seal:r.seal,cutAt:r.cutAt}))}catch(k){throw y?.isGiven===!0?JCs(k,{isNoted:!0}):k}let P=[...w].find(([k])=>k===r.ended?.kept),x=P!==void 0&&!p.has(P[0])&&!It(i,r,P),j=_&&wve(z,"text",Object(F).text),I=j&&Object(j.returned).ref===void 0&&Object(j.received).args!==Object(r.payload).args;return{...R?.told(F)??{result:F},...r.ended!==void 0&&{answered:[...p]},...x&&{unmatched:!0},...y?.isGiven===!0&&{withheld:!0},...j&&!I&&{textBy:j.plugin}}}let K=(r,u)=>dSn(u,(T)=>v.run(r.id,()=>O(r,()=>S.run(void 0,T)))),Y=(r,u,T)=>c5(K(r,IAs(Vt(i,{request:r,hostNext:u,signal:T})))),X=(r)=>r;return{opFailureOf:(r)=>Array.from(c.values(),(u)=>u.environment.opFailureOf(r)).find((u)=>u!==void 0),ownsValue:(r)=>Array.from(c.values()).some((u)=>u.environment.ownsValue(r)),has:(r)=>c.has(r),async load(r,u){let T=new AbortController;h.set(r,T);let p;try{p=await l(Pt(i,r),u,{stamp:n?{view:n,environmentId:r}:void 0,signal:T.signal,hostStream:Nt(i,r),inputs:s?.(),framed:(y,w)=>g.run({environmentId:r,registration:y},w),blamedFor:()=>ue(i)[0],blamedWalk:ot(i,r)})}finally{h.delete(r)}return c.set(r,{environment:p,name:u.pluginName,tier:u.tier,isPersons:u.isPersons,isRequired:u.isRequired,nextTo:new Set(u.scan.nextTo??[]),scan:u.scan,answersForEngine:zRo(u.modulePath)}),{registered:p.activation.registrations.registered}},taken:(r,u)=>c.get(r)?.environment.activation.registrations.taken(u),unload(r){h.get(r)?.abort(),h.delete(r);let u=c.get(r);if(u){for(let[T,p]of E)if(p.environmentId===r)L(T,V_e(u.name).message);c.delete(r),i.resolving.delete(r),u.environment.dispose()}for(let T of H.keys())if(T.startsWith(V(r,0).slice(0,-1)))H.delete(T)},dispatch:B,dispatchStream:Y,link:(r)=>Z(i,X(r)),linkStreams:(r)=>fe(i,X(r)),within:q,withinSteps:K,async resolveTables(r,u){let{environment:T}=C(i,r),p=(i.resolving.get(r)??0)+1;i.resolving.set(r,p);let y=Xl(ye),w=await Promise.all(u.map(async(F)=>({surface:F.surface,component:F.component,answer:await jt(i,{environmentId:r,request:F,core:y()[F.surface]})})));if(c.get(r)?.environment===T&&i.resolving.get(r)===p)T.storeResolved(w)},build:(r,u,T)=>{C(i,r).environment.activation.finalize(u,T)},callInterface(r,{name:u,method:T,args:p},y){let{environment:w}=C(i,r),R=y?.stream,F=R!==void 0,z=void 0,_=F&&R<0?E.get(-R):void 0;if(y&&F&&_?.environmentId===r)return i.closing.set(-R,y.callId),new Promise((M)=>{_.closed=M,E.set(R,{..._,steps:void 0})}).finally(()=>{i.closing.delete(-R),E.delete(R)});let P=F&&R!==y?.callId?E.get(R):{environmentId:r,controller:new AbortController,served:y},x=y;if(P?.environmentId!==r)throw new Ue(`$.${u}.${T}: no stream is open`);if(x)i.servingLive.add(x.callId),E.set(R??x.callId,P);let I=x!==void 0&&!F&&!0&&m!==Number.POSITIVE_INFINITY?setTimeout(W,m,x.callId):void 0;function k(){if(clearTimeout(I),x)i.servingLive.delete(x.callId);if(x&&!F)E.delete(x.callId)}let{signal:A}=P.controller,G=(M)=>Bpl(n,x?.callers??[],M),ce=()=>({name:u,method:T,args:w.cloneIn(p)}),de=void 0,go=(M)=>v.exit(()=>i.handing.exit(()=>U(de??x,M))),le=()=>{return},Ne=()=>G(()=>le()??w.activation.callInterface(ce(),A)).then(de?void 0:w.leaving),Ie=async()=>{P.raced??=$Ro(new Promise((vo,Ce)=>$d(A,{abort:Ce}))),P.steps??=G(()=>le()??w.activation.openInterface(ce(),A));let M=await P.raced(P.steps);A.throwIfAborted();let ae=await P.raced(G(()=>M.next()));if(ae.done===!0)E.delete(Number(R));return{done:ae.done===!0,value:w.leaving(ae.value)}};try{return U(x,F?Ie:Ne).finally(k)}catch(M){throw k(),M}},abortCall:L,press(r,{handle:u,sent:T},p){let{environment:y}=C(i,r),w=H.get(V(r,u));if(w===void 0)return Promise.reject(new Ue(`ui.press/ui.input/ui.select: no handler is held under handle ${u}`));let R=et(T,r,p);return g.run(void 0,()=>S.run(R,O,void 0,()=>y.invoke(w,[y.cloneIn(p)]).then(()=>{return}).finally(()=>{R.isLive=!1})))},releasePresses:(r,u)=>{for(let T of u)H.delete(V(r,T))}}}

// --- B (offset 176600391) ---
function B(r,u,T){let p=new Set,y=r.event===Q?{isGiven:!1}:void 0,w=new Map,R=r.event==="ui.render"&&oml(r.payload)?ke(r.payload):void 0,F,z=[],_=f&&r.event==="command.run";try{F=await q(r,r.event,()=>aR({e:r.payload,handlers:r.environments.map((k)=>Z(i,{environmentId:k,event:r.event,raised:r.payload,...!1,leftOut:r.leftOut?.find((A)=>A.environmentId===k)?.registrations,isToolBody:r.toolBodies?.includes(k),ended:r.ended,caughtAnswered:(A)=>p.add(A),...y&&{withheld:()=>{y.isGiven=!0}},endedReached:(A,G)=>w.set(A,G)})),site:R?.site??VX(r.event,r.raise),signal:T,isHopFold:!0,trace:_?(k)=>void(z=k):void 0,bottom:(k,A,G=FRo)=>(R?.reach(k),u(k,A,G)),origin:r.origin,floors:r.floors,seal:r.seal,cutAt:r.cutAt}))}catch(k){throw y?.isGiven===!0?JCs(k,{isNoted:!0}):k}let P=[...w].find(([k])=>k===r.ended?.kept),x=P!==void 0&&!p.has(P[0])&&!It(i,r,P),j=_&&wve(z,"text",Object(F).text),I=j&&Object(j.returned).ref===void 0&&Object(j.received).args!==Object(r.payload).args;return{...R?.told(F)??{result:F},...r.ended!==void 0&&{answered:[...p]},...x&&{unmatched:!0},...y?.isGiven===!0&&{withheld:!0},...j&&!I&&{textBy:j.plugin}}}let K=(r,u)=>dSn(u,(T)=>v.run(r.id,()=>O(r,()=>S.run(void 0,T)))),Y=(r,u,T)=>c5(K(r,IAs(Vt(i,{request:r,hostNext:u,signal:T})))),X=(r)=>r;return{opFailureOf:(r)=>Array.from(c.values(),(u)=>u.environment.opFailureOf(r)).find((u)=>u!==void 0),ownsValue:(r)=>Array.from(c.values()).some((u)=>u.environment.ownsValue(r)),has:(r)=>c.has(r),async load(r,u){let T=new AbortController;h.set(r,T);let p;try{p=await l(Pt(i,r),u,{stamp:n?{view:n,environmentId:r}:void 0,signal:T.signal,hostStream:Nt(i,r),inputs:s?.(),framed:(y,w)=>g.run({environmentId:r,registration:y},w),blamedFor:()=>ue(i)[0],blamedWalk:ot(i,r)})}finally{h.delete(r)}return c.set(r,{environment:p,name:u.pluginName,tier:u.tier,isPersons:u.isPersons,isRequired:u.isRequired,nextTo:new Set(u.scan.nextTo??[]),scan:u.scan,answersForEngine:zRo(u.modulePath)}),{registered:p.activation.registrations.registered}},taken:(r,u)=>c.get(r)?.environment.activation.registrations.taken(u),unload(r){h.get(r)?.abort(),h.delete(r);let u=c.get(r);if(u){for(let[T,p]of E)if(p.environmentId===r)L(T,V_e(u.name).message);c.delete(r),i.resolving.delete(r),u.environment.dispose()}for(let T of H.keys())if(T.startsWith(V(r,0).slice(0,-1)))H.delete(T)},dispatch:B,dispatchStream:Y,link:(r)=>Z(i,X(r)),linkStreams:(r)=>fe(i,X(r)),within:q,withinSteps:K,async resolveTables(r,u){let{environment:T}=C(i,r),p=(i.resolving.get(r)??0)+1;i.resolving.set(r,p);let y=Xl(ye),w=await Promise.all(u.map(async(F)=>({surface:F.surface,component:F.component,answer:await jt(i,{environmentId:r,request:F,core:y()[F.surface]})})));if(c.get(r)?.environment===T&&i.resolving.get(r)===p)T.storeResolved(w)},build:(r,u,T)=>{C(i,r).environment.activation.finalize(u,T)},callInterface(r,{name:u,method:T,args:p},y){let{environment:w}=C(i,r),R=y?.stream,F=R!==void 0,z=void 0,_=F&&R<0?E.get(-R):void 0;if(y&&F&&_?.environmentId===r)return i.closing.set(-R,y.callId),new Promise((M)=>{_.closed=M,E.set(R,{..._,steps:void 0})}).finally(()=>{i.closing.delete(-R),E.delete(R)});let P=F&&R!==y?.callId?E.get(R):{environmentId:r,controller:new AbortController,served:y},x=y;if(P?.environmentId!==r)throw new Ue(`$.${u}.${T}: no stream is open`);if(x)i.servingLive.add(x.callId),E.set(R??x.callId,P);let I=x!==void 0&&!F&&!0&&m!==Number.POSITIVE_INFINITY?setTimeout(W,m,x.callId):void 0;function k(){if(clearTimeout(I),x)i.servingLive.delete(x.callId);if(x&&!F)E.delete(x.callId)}let{signal:A}=P.controller,G=(M)=>Bpl(n,x?.callers??[],M),ce=()=>({name:u,method:T,args:w.cloneIn(p)}),de=void 0,go=(M)=>v.exit(()=>i.handing.exit(()=>U(de??x,M))),le=()=>{return},Ne=()=>G(()=>le()??w.activation.callInterface(ce(),A)).then(de?void 0:w.leaving),Ie=async()=>{P.raced??=$Ro(new Promise((vo,Ce)=>$d(A,{abort:Ce}))),P.steps??=G(()=>le()??w.activation.openInterface(ce(),A));let M=await P.raced(P.steps);A.throwIfAborted();let ae=await P.raced(G(()=>M.next()));if(ae.done===!0)E.delete(Number(R));return{done:ae.done===!0,value:w.leaving(ae.value)}};try{return U(x,F?Ie:Ne).finally(k)}catch(M){throw k(),M}},abortCall:L,press(r,{handle:u,sent:T},p){let{environment:y}=C(i,r),w=H.get(V(r,u));if(w===void 0)return Promise.reject(new Ue(`ui.press/ui.input/ui.select: no handler is held under handle ${u}`));let R=et(T,r,p);return g.run(void 0,()=>S.run(R,O,void 0,()=>y.invoke(w,[y.cloneIn(p)]).then(()=>{return}).finally(()=>{R.isLive=!1})))},releasePresses:(r,u)=>{for(let T of u)H.delete(V(r,T))}}}

// --- k (offset 176603812) ---
function k(){if(clearTimeout(I),x)i.servingLive.delete(x.callId);if(x&&!F)E.delete(x.callId)}let{signal:A}=P.controller,G=(M)=>Bpl(n,x?.callers??[],M),ce=()=>({name:u,method:T,args:w.cloneIn(p)}),de=void 0,go=(M)=>v.exit(()=>i.handing.exit(()=>U(de??x,M))),le=()=>{return},Ne=()=>G(()=>le()??w.activation.callInterface(ce(),A)).then(de?void 0:w.leaving),Ie=async()=>{P.raced??=$Ro(new Promise((vo,Ce)=>$d(A,{abort:Ce}))),P.steps??=G(()=>le()??w.activation.openInterface(ce(),A));let M=await P.raced(P.steps);A.throwIfAborted();let ae=await P.raced(G(()=>M.next()));if(ae.done===!0)E.delete(Number(R));return{done:ae.done===!0,value:w.leaving(ae.value)}};try{return U(x,F?Ie:Ne).finally(k)}catch(M){throw k(),M}}

// --- a (offset 176612951) ---
function a(){if(t.ports.get(n)!==h)return Promise.reject(g());if(u!==void 0)v.set(r,u);return P({pending:c,key:r,send:()=>{E.postMessage({type:"op_pull",opId:r,...i?{}:{open:e}}),i=!0},onAbort:f?()=>E.postMessage({type:"op_abort",opId:r,reason:Q6n(f)}):()=>{},signal:f,notPlainMessage:(m)=>nNi(s,d(m))})}try{while(!0){let m=await a().catch((y)=>{throw p=!0,y});if(m.done)return p=!0,m.value;yield m.value}}finally{if(i&&!p)E.postMessage({type:"op_close",opId:r})}}

// --- E (offset 176681146) ---
function E(I){let f=I.length>d?I.slice(0,d):I;if(typeof f==="string")a+=f,s?.(f);else u.push(f);if(d-=I.length,d<0)throw new he}async function T(I){for await(let f of I)E(typeof f==="string"?i?f:Buffer.from(f):i?_.decode(f,{stream:!0}):f);if(i)E(_.decode());return i?a:Buffer.concat(u).toString(n)}let S=T(e);return{whole:S,async soFar(){return await Wt(0),e.destroy(),S.catch(()=>i?a:Buffer.concat(u))}}}

// --- T (offset 176681280) ---
function T(I){for await(let f of I)E(typeof f==="string"?i?f:Buffer.from(f):i?_.decode(f,{stream:!0}):f);if(i)E(_.decode());return i?a:Buffer.concat(u).toString(n)}let S=T(e);return{whole:S,async soFar(){return await Wt(0),e.destroy(),S.catch(()=>i?a:Buffer.concat(u))}}}

// --- p6n (offset 176702108) ---
function p6n(e){return Gn.has(e)||yn.test(e)}var dic=new Set(["GITHUB_TOKEN","GH_TOKEN","GH_ENTERPRISE_TOKEN","GITHUB_ENTERPRISE_TOKEN"]),_t=["INPUT_","ORG_GRADLE_PROJECT_","POETRY_PYPI_TOKEN_","POETRY_HTTP_BASIC_","CARGO_REGISTRIES_","CONAN_LOGIN_USERNAME_","CONAN_PASSWORD_"],se=["POETRY_HTTP_BASIC_","CONAN_LOGIN_USERNAME_"],$n=new RegExp(`^(?:${_t.join("|")})`,"i"),xn=new RegExp(`^(?:INPUT_)?(?:${se.join("|")})`,"i");function rSn(e){let n=e.replace(/-/g,"_");return $n.test(n)&&(xn.test(n)||/USER(?:_?NAME)?_?[0-9]*$/i.test(n)||qFe(n))}var Hn=se.flatMap((e)=>[`${N(e)}*`,`${N(`INPUT_${e}`)}*`,`${N(`INPUT_${e.replace(/_/g,"-")}`).replace(/^INPUT-/,"INPUT_")}*`]).concat(_t.filter((e)=>!se.includes(e)).flatMap((e)=>["USER","USERNAME","USER_NAME","USER-NAME"].flatMap((n)=>["","[0-9]","[0-9][0-9]","[_-][0-9]","[_-][0-9][0-9]"].map((o)=>`${N(e)}*${N(n)}${o}`)))).join("|"),y="__CLAUDE_CC_KEEP_";function cic(e,n={}){let o=new Set((n.denied??[]).map((_)=>_.toUpperCase())),s=new Set((n.masked??[]).map((_)=>_.toUpperCase())),i={};for(let[_,u]of Object.entries(e)){if(o.has(_.toUpperCase()))continue;if(s.has(_.toUpperCase()))continue;if(u!==void 0&&u.trim()!==""&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(_)&&(d6n(_)||z_r(_,"")!==void 0))i[`${y}${_}`]=u}return i}function uic({sandboxMasked:e=[]}={}){let n=e.filter((O)=>/^[A-Za-z_][A-Za-z0-9_]*$/.test(O)),s=`case "$__cc_name" in (${n.length>0?n.join("|"):"''__cc_none__"}) \\builtin true;; (*) \\builtin false;; esac`,i=je.map(N).concat(Ze.map((O)=>N(`${O}S`))).flatMap((O)=>[O,`${O}[_0-9]*`,`*_${O}`,`*_${O}[_0-9]*`]).concat(ze.map(N).flatMap((O)=>[`*${O}`,`*${O}[_0-9]*`]),Xe.map(N).flatMap((O)=>[`*_${O}`,`*_${O}[_0-9]*`])).concat(on).join("|"),_=[...tit,...c6n(),"GITHUB_TOKEN","GH_TOKEN"],u=_.join(" "),a=_.map((O)=>O.toUpperCase()).join(" "),d=`__cc_uc=; ( LC_ALL=C \\builtin eval ': "\${__cc_uc^^}"' ) 2>/dev/null && __cc_uc=b; \\builtin test -n "$__cc_uc" || { ( LC_ALL=C \\builtin eval ': "\${(U)__cc_uc}"' ) 2>/dev/null && __cc_uc=z; } || \\builtin true`,E=`__cc_upper="$__cc_name"; case "$__cc_uc" in b) LC_ALL=C \\builtin eval '__cc_upper="\${__cc_name^^}"';; z) LC_ALL=C \\builtin eval '__cc_upper="\${(U)__cc_name}"';; esac`,T=`{ ! ${s} && (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; }`,S='\\builtin eval "__cc_set=\\${$__cc_name+x}"; \\builtin test -n "$__cc_set"',I="{ \\builtin compgen -v || \\builtin set; }",f=Be.map((O)=>`__cc_fold="\${__cc_fold//${O}/${O[0]+O.slice(1).toLowerCase()}}"`).join("; "),g=(O,U="__cc_fold")=>`__cc_fold="\${${O}}"; ${f}; __cc_split=; __cc_prev=; __cc_i=0; while \\builtin test "$__cc_i" -lt "\${#${U}}"; do __cc_c="\${${U}:$__cc_i:1}"; case "$__cc_prev$__cc_c" in [[:lower:][:digit:]][[:upper:]]) __cc_split="\${__cc_split}_";; [[:upper:]][[:upper:]]) case "\${${U}:$((__cc_i+1)):1}" in [[:lower:]]) __cc_split="\${__cc_split}_";; esac;; esac; __cc_split="$__cc_split$__cc_c"; __cc_prev="$__cc_c"; __cc_i=$((__cc_i+1)); done; case "$__cc_split" in ''|${i}) ${T};; esac`,R=g("__cc_name"),C="__cc_ncm=; \\builtin shopt -q nocasematch && __cc_ncm=1; \\builtin shopt -u nocasematch || \\builtin true",X='\\builtin test -z "$__cc_ncm" || \\builtin shopt -s nocasematch || \\builtin true',z='{ (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }',Tr='{ (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; }',Nt=ve.join(" "),pe=[...tt,"GOFLAGS"].join(" "),Z=((O)=>`'${O.replace(/'/g,"'\\''")}'`)(X3t),mt=Object.entries(Object.entries(Ve).reduce((O,[U,J])=>((O[J]??=[]).push(U),O),{})).map(([O,U])=>{let J=[O,...Ye[O]??[]].map((ht)=>`\\\${${ht}:+x}`).join("");return`for __cc_name in ${U.join(" ")}; do \\builtin eval "__cc_val=\\\${$__cc_name-}"; \\builtin test "$__cc_val" = ${Z} || \\builtin continue; \\builtin eval "__cc_set=${J}"; \\builtin test -n "$__cc_set" || { __cc_name=${O}; __cc_r=${Z}; { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }; }; \\builtin break; done`}).join("; "),Sr="CARGO_REGISTRIES_*_INDEX|POETRY_REPOSITORIES_*_URL|[Cc]argo_[Rr]egistries_*_[Ii]ndex|npm_config_registry|[Nn][Pp][Mm]_[Cc][Oo][Nn][Ff][Ii][Gg]_[Rr][Ee][Gg][Ii][Ss][Tt][Rr][Yy]",Pt=`\\builtin eval "$({ \\builtin compgen -v || \\builtin set; } 2>/dev/null | while \\builtin read -r __cc_line; do __cc_v="\${__cc_line%%=*}"; __cc_v="\${__cc_v#${y}}"; case "$__cc_v" in (''|[0-9]*|*[!A-Za-z0-9_]*) ;; (CARGO_REGISTRIES_*_INDEX|POETRY_REPOSITORIES_*_URL|[Cc]argo_[Rr]egistries_*_[Ii]ndex|npm_config_registry|[Nn][Pp][Mm]_[Cc][Oo][Nn][Ff][Ii][Gg]_[Rr][Ee][Gg][Ii][Ss][Tt][Rr][Yy]) \\builtin printf '__cc_visit %s\\n' "$__cc_v";; esac; done)"`,Lt=`\\builtin eval "$({ \\builtin compgen -v || \\builtin set; } 2>/dev/null | while \\builtin read -r __cc_line; do __cc_v="\${__cc_line%%=*}"; case "$__cc_v" in (*[!A-Za-z0-9_]*) ;; (${y}*) \\builtin printf '\\\\builtin unset -v %s\\n' "$__cc_v";; esac; done)"`,Dt=`__cc_visit() { ${`__cc_name=$1; case "$__cc_name" in ''|[0-9]*|*[!A-Za-z0-9_]*) return 0;; esac; ! ${s} || return 0; \\builtin eval "__cc_k=\\\${${y}$__cc_name+x}; __cc_r=\\\${${y}$__cc_name-}; __cc_val=\\\${$__cc_name-}; __cc_has=\\\${$__cc_name+x}"; if \\builtin test -n "$__cc_k"; then \\builtin test "$__cc_has$__cc_val" = "x$__cc_r" || { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }; else \\builtin test -n "$__cc_val" || return 0; case " ${pe} " in *" $__cc_name "*) { (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; };; *) __cc_r=${Z}; { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; };; esac; fi; return 0`}; }; for __cc_n in ${Nt} ${pe}; do __cc_visit "$__cc_n"; done; ${Pt}; ${mt}; ${Lt}; \\builtin unset -f __cc_visit`;return`{ __cc_ncm=; \\builtin shopt -q nocasematch && __cc_ncm=1; \\builtin shopt -u nocasematch || \\builtin true; __cc_uc=; ( LC_ALL=C \\builtin eval ': "\${__cc_uc^^}"' ) 2>/dev/null && __cc_uc=b; \\builtin test -n "$__cc_uc" || { ( LC_ALL=C \\builtin eval ': "\${(U)__cc_uc}"' ) 2>/dev/null && __cc_uc=z; } || \\builtin true; while \\builtin read -r __cc_line; do __cc_name="\${__cc_line%%=*}"; case "$__cc_name" in ''|[0-9]*|*[!A-Za-z0-9_]*) \\builtin continue;; esac; __cc_upper="$__cc_name"; case "$__cc_uc" in b) LC_ALL=C \\builtin eval '__cc_upper="\${__cc_name^^}"';; z) LC_ALL=C \\builtin eval '__cc_upper="\${(U)__cc_name}"';; esac; case " ${a} " in *" $__cc_upper "*) ${T}; \\builtin continue;; esac; case "$__cc_name" in ${Hn}) ${T}; \\builtin continue;; esac; case "$__cc_name" in ${sn.join("|")}) ;; ${Dn}) __cc_rest="\${__cc_name#*_}"; case "$__cc_rest" in ${i}) ${T};; *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${g("__cc_rest")};; esac;; ${i}) ${T};; ${bn}) __cc_rest="\${__cc_name#*__}"; __cc_rest="\${__cc_rest//___/-}"; case "$__cc_rest" in *__*[A-Za-z][A-Za-z]) ${T};; *) case "$__cc_name" in *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${R};; esac;; esac;; ${Un}) ${T};; *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${R};; esac; done < <({ \\builtin compgen -v || \\builtin set; }); for __cc_name in ${u}; do \\builtin eval "__cc_set=\\\${$__cc_name+x}"; \\builtin test -n "$__cc_set" && ${T}; done; ${Dt}; \\builtin test -z "$__cc_ncm" || \\builtin shopt -s nocasematch || \\builtin true; \\builtin unset -v __cc_line __cc_name __cc_rest __cc_set __cc_val __cc_r __cc_v __cc_k __cc_has __cc_n __cc_split __cc_fold __cc_prev __cc_i __cc_c __cc_ncm __cc_uc __cc_upper; \\builtin true; } 2>/dev/null`}function Q9e(e={}){let n={...process.env,...e},o=new Set(tpl(n));for(let[s,i]of Object.entries(n))if(i!==void 0&&!J3t(s)&&!d6n(s)&&z_r(s,"")===void 0&&G_r(s,typeof i==="string"?i:String(i)))o.add(s);return[...o]}function tpl(e){let n=new Set([...tit,...c6n(),"GITHUB_TOKEN","GH_TOKEN"]);for(let o of Object.keys(e))if(qFe(o)||rSn(o))n.add(o);return[...n]}function N(e){return[...e].map((n)=>n.toLowerCase()===n?n:`[${n}${n.toLowerCase()}]`).join("")}function L2(e){let n=e.length>W?e.slice(0,W):e,o=(i)=>{let _=i.search(/\s/),u=_===-1?i:i.slice(0,_),a=u.lastIndexOf("@");if(a===-1)return!1;let d=u.slice(0,a);if(Fe(d,u.slice(a+1)))return!1;return d.includes(":")||!/[/?#]/.test(d)&&Mn(d)},s=n.indexOf("://");while(s!==-1){if(s>0&&/[a-z0-9+.-]/i.test(n[s-1]??"")){if(o(n.slice(s+3)))return!0}s=n.indexOf("://",s+3)}if(n.startsWith("//")&&o(n.slice(2)))return!0;return/^[^\s/@:]+:(?!\/\/)(?![\\/])[^\s@]*@[^\s/@]+/.test(n)&&!/^[a-z]:[\\/]/i.test(n)&&!wn.test(n)&&!Fe(n.slice(0,n.lastIndexOf("@",n.search(/\s|$/))),n.slice(n.lastIndexOf("@",n.search(/\s|$/))+1))&&!/^(?:mailto|sips?|xmpp|im|acct):/i.test(n)||Vn.test(n)||Kn.test(n)||/["']?sonar\.login["']?\s*[:=]\s*["']?[^\s"',}]{8,}/.test(n)||npl.test(n)||/\bauthorization\s*[:=]\s*["']?[a-z][a-z0-9_-]*\s+[A-Za-z0-9._~+\/=-]{8,}/i.test(n)||/\b(?:[Tt]oken|TOKEN)\s+(?=[A-Za-z0-9_~+=-]*[0-9])(?=[A-Za-z0-9_~+=-]*[A-Z])(?=([A-Za-z0-9_~+=-]{20,}))\1(?![\/.])/.test(n)||/\b(?:Bearer|Basic)\s+(?=[A-Za-z._~+\/=-]*[0-9]|(?:[A-Za-z0-9._~+\/=-]*?[a-z][A-Z](?![a-z])){2}|[A-Za-z0-9.-]*[_~+\/=])[A-Za-z0-9._~+\/=-]{8,}/.test(n)}

// --- rSn (offset 176702531) ---
function rSn(e){let n=e.replace(/-/g,"_");return $n.test(n)&&(xn.test(n)||/USER(?:_?NAME)?_?[0-9]*$/i.test(n)||qFe(n))}var Hn=se.flatMap((e)=>[`${N(e)}*`,`${N(`INPUT_${e}`)}*`,`${N(`INPUT_${e.replace(/_/g,"-")}`).replace(/^INPUT-/,"INPUT_")}*`]).concat(_t.filter((e)=>!se.includes(e)).flatMap((e)=>["USER","USERNAME","USER_NAME","USER-NAME"].flatMap((n)=>["","[0-9]","[0-9][0-9]","[_-][0-9]","[_-][0-9][0-9]"].map((o)=>`${N(e)}*${N(n)}${o}`)))).join("|"),y="__CLAUDE_CC_KEEP_";function cic(e,n={}){let o=new Set((n.denied??[]).map((_)=>_.toUpperCase())),s=new Set((n.masked??[]).map((_)=>_.toUpperCase())),i={};for(let[_,u]of Object.entries(e)){if(o.has(_.toUpperCase()))continue;if(s.has(_.toUpperCase()))continue;if(u!==void 0&&u.trim()!==""&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(_)&&(d6n(_)||z_r(_,"")!==void 0))i[`${y}${_}`]=u}return i}function uic({sandboxMasked:e=[]}={}){let n=e.filter((O)=>/^[A-Za-z_][A-Za-z0-9_]*$/.test(O)),s=`case "$__cc_name" in (${n.length>0?n.join("|"):"''__cc_none__"}) \\builtin true;; (*) \\builtin false;; esac`,i=je.map(N).concat(Ze.map((O)=>N(`${O}S`))).flatMap((O)=>[O,`${O}[_0-9]*`,`*_${O}`,`*_${O}[_0-9]*`]).concat(ze.map(N).flatMap((O)=>[`*${O}`,`*${O}[_0-9]*`]),Xe.map(N).flatMap((O)=>[`*_${O}`,`*_${O}[_0-9]*`])).concat(on).join("|"),_=[...tit,...c6n(),"GITHUB_TOKEN","GH_TOKEN"],u=_.join(" "),a=_.map((O)=>O.toUpperCase()).join(" "),d=`__cc_uc=; ( LC_ALL=C \\builtin eval ': "\${__cc_uc^^}"' ) 2>/dev/null && __cc_uc=b; \\builtin test -n "$__cc_uc" || { ( LC_ALL=C \\builtin eval ': "\${(U)__cc_uc}"' ) 2>/dev/null && __cc_uc=z; } || \\builtin true`,E=`__cc_upper="$__cc_name"; case "$__cc_uc" in b) LC_ALL=C \\builtin eval '__cc_upper="\${__cc_name^^}"';; z) LC_ALL=C \\builtin eval '__cc_upper="\${(U)__cc_name}"';; esac`,T=`{ ! ${s} && (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; }`,S='\\builtin eval "__cc_set=\\${$__cc_name+x}"; \\builtin test -n "$__cc_set"',I="{ \\builtin compgen -v || \\builtin set; }",f=Be.map((O)=>`__cc_fold="\${__cc_fold//${O}/${O[0]+O.slice(1).toLowerCase()}}"`).join("; "),g=(O,U="__cc_fold")=>`__cc_fold="\${${O}}"; ${f}; __cc_split=; __cc_prev=; __cc_i=0; while \\builtin test "$__cc_i" -lt "\${#${U}}"; do __cc_c="\${${U}:$__cc_i:1}"; case "$__cc_prev$__cc_c" in [[:lower:][:digit:]][[:upper:]]) __cc_split="\${__cc_split}_";; [[:upper:]][[:upper:]]) case "\${${U}:$((__cc_i+1)):1}" in [[:lower:]]) __cc_split="\${__cc_split}_";; esac;; esac; __cc_split="$__cc_split$__cc_c"; __cc_prev="$__cc_c"; __cc_i=$((__cc_i+1)); done; case "$__cc_split" in ''|${i}) ${T};; esac`,R=g("__cc_name"),C="__cc_ncm=; \\builtin shopt -q nocasematch && __cc_ncm=1; \\builtin shopt -u nocasematch || \\builtin true",X='\\builtin test -z "$__cc_ncm" || \\builtin shopt -s nocasematch || \\builtin true',z='{ (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }',Tr='{ (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; }',Nt=ve.join(" "),pe=[...tt,"GOFLAGS"].join(" "),Z=((O)=>`'${O.replace(/'/g,"'\\''")}'`)(X3t),mt=Object.entries(Object.entries(Ve).reduce((O,[U,J])=>((O[J]??=[]).push(U),O),{})).map(([O,U])=>{let J=[O,...Ye[O]??[]].map((ht)=>`\\\${${ht}:+x}`).join("");return`for __cc_name in ${U.join(" ")}; do \\builtin eval "__cc_val=\\\${$__cc_name-}"; \\builtin test "$__cc_val" = ${Z} || \\builtin continue; \\builtin eval "__cc_set=${J}"; \\builtin test -n "$__cc_set" || { __cc_name=${O}; __cc_r=${Z}; { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }; }; \\builtin break; done`}).join("; "),Sr="CARGO_REGISTRIES_*_INDEX|POETRY_REPOSITORIES_*_URL|[Cc]argo_[Rr]egistries_*_[Ii]ndex|npm_config_registry|[Nn][Pp][Mm]_[Cc][Oo][Nn][Ff][Ii][Gg]_[Rr][Ee][Gg][Ii][Ss][Tt][Rr][Yy]",Pt=`\\builtin eval "$({ \\builtin compgen -v || \\builtin set; } 2>/dev/null | while \\builtin read -r __cc_line; do __cc_v="\${__cc_line%%=*}"; __cc_v="\${__cc_v#${y}}"; case "$__cc_v" in (''|[0-9]*|*[!A-Za-z0-9_]*) ;; (CARGO_REGISTRIES_*_INDEX|POETRY_REPOSITORIES_*_URL|[Cc]argo_[Rr]egistries_*_[Ii]ndex|npm_config_registry|[Nn][Pp][Mm]_[Cc][Oo][Nn][Ff][Ii][Gg]_[Rr][Ee][Gg][Ii][Ss][Tt][Rr][Yy]) \\builtin printf '__cc_visit %s\\n' "$__cc_v";; esac; done)"`,Lt=`\\builtin eval "$({ \\builtin compgen -v || \\builtin set; } 2>/dev/null | while \\builtin read -r __cc_line; do __cc_v="\${__cc_line%%=*}"; case "$__cc_v" in (*[!A-Za-z0-9_]*) ;; (${y}*) \\builtin printf '\\\\builtin unset -v %s\\n' "$__cc_v";; esac; done)"`,Dt=`__cc_visit() { ${`__cc_name=$1; case "$__cc_name" in ''|[0-9]*|*[!A-Za-z0-9_]*) return 0;; esac; ! ${s} || return 0; \\builtin eval "__cc_k=\\\${${y}$__cc_name+x}; __cc_r=\\\${${y}$__cc_name-}; __cc_val=\\\${$__cc_name-}; __cc_has=\\\${$__cc_name+x}"; if \\builtin test -n "$__cc_k"; then \\builtin test "$__cc_has$__cc_val" = "x$__cc_r" || { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }; else \\builtin test -n "$__cc_val" || return 0; case " ${pe} " in *" $__cc_name "*) { (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; };; *) __cc_r=${Z}; { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; };; esac; fi; return 0`}; }; for __cc_n in ${Nt} ${pe}; do __cc_visit "$__cc_n"; done; ${Pt}; ${mt}; ${Lt}; \\builtin unset -f __cc_visit`;return`{ __cc_ncm=; \\builtin shopt -q nocasematch && __cc_ncm=1; \\builtin shopt -u nocasematch || \\builtin true; __cc_uc=; ( LC_ALL=C \\builtin eval ': "\${__cc_uc^^}"' ) 2>/dev/null && __cc_uc=b; \\builtin test -n "$__cc_uc" || { ( LC_ALL=C \\builtin eval ': "\${(U)__cc_uc}"' ) 2>/dev/null && __cc_uc=z; } || \\builtin true; while \\builtin read -r __cc_line; do __cc_name="\${__cc_line%%=*}"; case "$__cc_name" in ''|[0-9]*|*[!A-Za-z0-9_]*) \\builtin continue;; esac; __cc_upper="$__cc_name"; case "$__cc_uc" in b) LC_ALL=C \\builtin eval '__cc_upper="\${__cc_name^^}"';; z) LC_ALL=C \\builtin eval '__cc_upper="\${(U)__cc_name}"';; esac; case " ${a} " in *" $__cc_upper "*) ${T}; \\builtin continue;; esac; case "$__cc_name" in ${Hn}) ${T}; \\builtin continue;; esac; case "$__cc_name" in ${sn.join("|")}) ;; ${Dn}) __cc_rest="\${__cc_name#*_}"; case "$__cc_rest" in ${i}) ${T};; *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${g("__cc_rest")};; esac;; ${i}) ${T};; ${bn}) __cc_rest="\${__cc_name#*__}"; __cc_rest="\${__cc_rest//___/-}"; case "$__cc_rest" in *__*[A-Za-z][A-Za-z]) ${T};; *) case "$__cc_name" in *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${R};; esac;; esac;; ${Un}) ${T};; *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${R};; esac; done < <({ \\builtin compgen -v || \\builtin set; }); for __cc_name in ${u}; do \\builtin eval "__cc_set=\\\${$__cc_name+x}"; \\builtin test -n "$__cc_set" && ${T}; done; ${Dt}; \\builtin test -z "$__cc_ncm" || \\builtin shopt -s nocasematch || \\builtin true; \\builtin unset -v __cc_line __cc_name __cc_rest __cc_set __cc_val __cc_r __cc_v __cc_k __cc_has __cc_n __cc_split __cc_fold __cc_prev __cc_i __cc_c __cc_ncm __cc_uc __cc_upper; \\builtin true; } 2>/dev/null`}function Q9e(e={}){let n={...process.env,...e},o=new Set(tpl(n));for(let[s,i]of Object.entries(n))if(i!==void 0&&!J3t(s)&&!d6n(s)&&z_r(s,"")===void 0&&G_r(s,typeof i==="string"?i:String(i)))o.add(s);return[...o]}function tpl(e){let n=new Set([...tit,...c6n(),"GITHUB_TOKEN","GH_TOKEN"]);for(let o of Object.keys(e))if(qFe(o)||rSn(o))n.add(o);return[...n]}function N(e){return[...e].map((n)=>n.toLowerCase()===n?n:`[${n}${n.toLowerCase()}]`).join("")}function L2(e){let n=e.length>W?e.slice(0,W):e,o=(i)=>{let _=i.search(/\s/),u=_===-1?i:i.slice(0,_),a=u.lastIndexOf("@");if(a===-1)return!1;let d=u.slice(0,a);if(Fe(d,u.slice(a+1)))return!1;return d.includes(":")||!/[/?#]/.test(d)&&Mn(d)},s=n.indexOf("://");while(s!==-1){if(s>0&&/[a-z0-9+.-]/i.test(n[s-1]??"")){if(o(n.slice(s+3)))return!0}s=n.indexOf("://",s+3)}if(n.startsWith("//")&&o(n.slice(2)))return!0;return/^[^\s/@:]+:(?!\/\/)(?![\\/])[^\s@]*@[^\s/@]+/.test(n)&&!/^[a-z]:[\\/]/i.test(n)&&!wn.test(n)&&!Fe(n.slice(0,n.lastIndexOf("@",n.search(/\s|$/))),n.slice(n.lastIndexOf("@",n.search(/\s|$/))+1))&&!/^(?:mailto|sips?|xmpp|im|acct):/i.test(n)||Vn.test(n)||Kn.test(n)||/["']?sonar\.login["']?\s*[:=]\s*["']?[^\s"',}]{8,}/.test(n)||npl.test(n)||/\bauthorization\s*[:=]\s*["']?[a-z][a-z0-9_-]*\s+[A-Za-z0-9._~+\/=-]{8,}/i.test(n)||/\b(?:[Tt]oken|TOKEN)\s+(?=[A-Za-z0-9_~+=-]*[0-9])(?=[A-Za-z0-9_~+=-]*[A-Z])(?=([A-Za-z0-9_~+=-]{20,}))\1(?![\/.])/.test(n)||/\b(?:Bearer|Basic)\s+(?=[A-Za-z._~+\/=-]*[0-9]|(?:[A-Za-z0-9._~+\/=-]*?[a-z][A-Z](?![a-z])){2}|[A-Za-z0-9.-]*[_~+\/=])[A-Za-z0-9._~+\/=-]{8,}/.test(n)}

// --- cic (offset 176703008) ---
function cic(e,n={}){let o=new Set((n.denied??[]).map((_)=>_.toUpperCase())),s=new Set((n.masked??[]).map((_)=>_.toUpperCase())),i={};for(let[_,u]of Object.entries(e)){if(o.has(_.toUpperCase()))continue;if(s.has(_.toUpperCase()))continue;if(u!==void 0&&u.trim()!==""&&/^[A-Za-z_][A-Za-z0-9_]*$/.test(_)&&(d6n(_)||z_r(_,"")!==void 0))i[`${y}${_}`]=u}return i}function uic({sandboxMasked:e=[]}={}){let n=e.filter((O)=>/^[A-Za-z_][A-Za-z0-9_]*$/.test(O)),s=`case "$__cc_name" in (${n.length>0?n.join("|"):"''__cc_none__"}) \\builtin true;; (*) \\builtin false;; esac`,i=je.map(N).concat(Ze.map((O)=>N(`${O}S`))).flatMap((O)=>[O,`${O}[_0-9]*`,`*_${O}`,`*_${O}[_0-9]*`]).concat(ze.map(N).flatMap((O)=>[`*${O}`,`*${O}[_0-9]*`]),Xe.map(N).flatMap((O)=>[`*_${O}`,`*_${O}[_0-9]*`])).concat(on).join("|"),_=[...tit,...c6n(),"GITHUB_TOKEN","GH_TOKEN"],u=_.join(" "),a=_.map((O)=>O.toUpperCase()).join(" "),d=`__cc_uc=; ( LC_ALL=C \\builtin eval ': "\${__cc_uc^^}"' ) 2>/dev/null && __cc_uc=b; \\builtin test -n "$__cc_uc" || { ( LC_ALL=C \\builtin eval ': "\${(U)__cc_uc}"' ) 2>/dev/null && __cc_uc=z; } || \\builtin true`,E=`__cc_upper="$__cc_name"; case "$__cc_uc" in b) LC_ALL=C \\builtin eval '__cc_upper="\${__cc_name^^}"';; z) LC_ALL=C \\builtin eval '__cc_upper="\${(U)__cc_name}"';; esac`,T=`{ ! ${s} && (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; }`,S='\\builtin eval "__cc_set=\\${$__cc_name+x}"; \\builtin test -n "$__cc_set"',I="{ \\builtin compgen -v || \\builtin set; }",f=Be.map((O)=>`__cc_fold="\${__cc_fold//${O}/${O[0]+O.slice(1).toLowerCase()}}"`).join("; "),g=(O,U="__cc_fold")=>`__cc_fold="\${${O}}"; ${f}; __cc_split=; __cc_prev=; __cc_i=0; while \\builtin test "$__cc_i" -lt "\${#${U}}"; do __cc_c="\${${U}:$__cc_i:1}"; case "$__cc_prev$__cc_c" in [[:lower:][:digit:]][[:upper:]]) __cc_split="\${__cc_split}_";; [[:upper:]][[:upper:]]) case "\${${U}:$((__cc_i+1)):1}" in [[:lower:]]) __cc_split="\${__cc_split}_";; esac;; esac; __cc_split="$__cc_split$__cc_c"; __cc_prev="$__cc_c"; __cc_i=$((__cc_i+1)); done; case "$__cc_split" in ''|${i}) ${T};; esac`,R=g("__cc_name"),C="__cc_ncm=; \\builtin shopt -q nocasematch && __cc_ncm=1; \\builtin shopt -u nocasematch || \\builtin true",X='\\builtin test -z "$__cc_ncm" || \\builtin shopt -s nocasematch || \\builtin true',z='{ (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }',Tr='{ (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; }',Nt=ve.join(" "),pe=[...tt,"GOFLAGS"].join(" "),Z=((O)=>`'${O.replace(/'/g,"'\\''")}'`)(X3t),mt=Object.entries(Object.entries(Ve).reduce((O,[U,J])=>((O[J]??=[]).push(U),O),{})).map(([O,U])=>{let J=[O,...Ye[O]??[]].map((ht)=>`\\\${${ht}:+x}`).join("");return`for __cc_name in ${U.join(" ")}; do \\builtin eval "__cc_val=\\\${$__cc_name-}"; \\builtin test "$__cc_val" = ${Z} || \\builtin continue; \\builtin eval "__cc_set=${J}"; \\builtin test -n "$__cc_set" || { __cc_name=${O}; __cc_r=${Z}; { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }; }; \\builtin break; done`}).join("; "),Sr="CARGO_REGISTRIES_*_INDEX|POETRY_REPOSITORIES_*_URL|[Cc]argo_[Rr]egistries_*_[Ii]ndex|npm_config_registry|[Nn][Pp][Mm]_[Cc][Oo][Nn][Ff][Ii][Gg]_[Rr][Ee][Gg][Ii][Ss][Tt][Rr][Yy]",Pt=`\\builtin eval "$({ \\builtin compgen -v || \\builtin set; } 2>/dev/null | while \\builtin read -r __cc_line; do __cc_v="\${__cc_line%%=*}"; __cc_v="\${__cc_v#${y}}"; case "$__cc_v" in (''|[0-9]*|*[!A-Za-z0-9_]*) ;; (CARGO_REGISTRIES_*_INDEX|POETRY_REPOSITORIES_*_URL|[Cc]argo_[Rr]egistries_*_[Ii]ndex|npm_config_registry|[Nn][Pp][Mm]_[Cc][Oo][Nn][Ff][Ii][Gg]_[Rr][Ee][Gg][Ii][Ss][Tt][Rr][Yy]) \\builtin printf '__cc_visit %s\\n' "$__cc_v";; esac; done)"`,Lt=`\\builtin eval "$({ \\builtin compgen -v || \\builtin set; } 2>/dev/null | while \\builtin read -r __cc_line; do __cc_v="\${__cc_line%%=*}"; case "$__cc_v" in (*[!A-Za-z0-9_]*) ;; (${y}*) \\builtin printf '\\\\builtin unset -v %s\\n' "$__cc_v";; esac; done)"`,Dt=`__cc_visit() { ${`__cc_name=$1; case "$__cc_name" in ''|[0-9]*|*[!A-Za-z0-9_]*) return 0;; esac; ! ${s} || return 0; \\builtin eval "__cc_k=\\\${${y}$__cc_name+x}; __cc_r=\\\${${y}$__cc_name-}; __cc_val=\\\${$__cc_name-}; __cc_has=\\\${$__cc_name+x}"; if \\builtin test -n "$__cc_k"; then \\builtin test "$__cc_has$__cc_val" = "x$__cc_r" || { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }; else \\builtin test -n "$__cc_val" || return 0; case " ${pe} " in *" $__cc_name "*) { (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; };; *) __cc_r=${Z}; { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; };; esac; fi; return 0`}; }; for __cc_n in ${Nt} ${pe}; do __cc_visit "$__cc_n"; done; ${Pt}; ${mt}; ${Lt}; \\builtin unset -f __cc_visit`;return`{ __cc_ncm=; \\builtin shopt -q nocasematch && __cc_ncm=1; \\builtin shopt -u nocasematch || \\builtin true; __cc_uc=; ( LC_ALL=C \\builtin eval ': "\${__cc_uc^^}"' ) 2>/dev/null && __cc_uc=b; \\builtin test -n "$__cc_uc" || { ( LC_ALL=C \\builtin eval ': "\${(U)__cc_uc}"' ) 2>/dev/null && __cc_uc=z; } || \\builtin true; while \\builtin read -r __cc_line; do __cc_name="\${__cc_line%%=*}"; case "$__cc_name" in ''|[0-9]*|*[!A-Za-z0-9_]*) \\builtin continue;; esac; __cc_upper="$__cc_name"; case "$__cc_uc" in b) LC_ALL=C \\builtin eval '__cc_upper="\${__cc_name^^}"';; z) LC_ALL=C \\builtin eval '__cc_upper="\${(U)__cc_name}"';; esac; case " ${a} " in *" $__cc_upper "*) ${T}; \\builtin continue;; esac; case "$__cc_name" in ${Hn}) ${T}; \\builtin continue;; esac; case "$__cc_name" in ${sn.join("|")}) ;; ${Dn}) __cc_rest="\${__cc_name#*_}"; case "$__cc_rest" in ${i}) ${T};; *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${g("__cc_rest")};; esac;; ${i}) ${T};; ${bn}) __cc_rest="\${__cc_name#*__}"; __cc_rest="\${__cc_rest//___/-}"; case "$__cc_rest" in *__*[A-Za-z][A-Za-z]) ${T};; *) case "$__cc_name" in *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${R};; esac;; esac;; ${Un}) ${T};; *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${R};; esac; done < <({ \\builtin compgen -v || \\builtin set; }); for __cc_name in ${u}; do \\builtin eval "__cc_set=\\\${$__cc_name+x}"; \\builtin test -n "$__cc_set" && ${T}; done; ${Dt}; \\builtin test -z "$__cc_ncm" || \\builtin shopt -s nocasematch || \\builtin true; \\builtin unset -v __cc_line __cc_name __cc_rest __cc_set __cc_val __cc_r __cc_v __cc_k __cc_has __cc_n __cc_split __cc_fold __cc_prev __cc_i __cc_c __cc_ncm __cc_uc __cc_upper; \\builtin true; } 2>/dev/null`}function Q9e(e={}){let n={...process.env,...e},o=new Set(tpl(n));for(let[s,i]of Object.entries(n))if(i!==void 0&&!J3t(s)&&!d6n(s)&&z_r(s,"")===void 0&&G_r(s,typeof i==="string"?i:String(i)))o.add(s);return[...o]}function tpl(e){let n=new Set([...tit,...c6n(),"GITHUB_TOKEN","GH_TOKEN"]);for(let o of Object.keys(e))if(qFe(o)||rSn(o))n.add(o);return[...n]}function N(e){return[...e].map((n)=>n.toLowerCase()===n?n:`[${n}${n.toLowerCase()}]`).join("")}function L2(e){let n=e.length>W?e.slice(0,W):e,o=(i)=>{let _=i.search(/\s/),u=_===-1?i:i.slice(0,_),a=u.lastIndexOf("@");if(a===-1)return!1;let d=u.slice(0,a);if(Fe(d,u.slice(a+1)))return!1;return d.includes(":")||!/[/?#]/.test(d)&&Mn(d)},s=n.indexOf("://");while(s!==-1){if(s>0&&/[a-z0-9+.-]/i.test(n[s-1]??"")){if(o(n.slice(s+3)))return!0}s=n.indexOf("://",s+3)}if(n.startsWith("//")&&o(n.slice(2)))return!0;return/^[^\s/@:]+:(?!\/\/)(?![\\/])[^\s@]*@[^\s/@]+/.test(n)&&!/^[a-z]:[\\/]/i.test(n)&&!wn.test(n)&&!Fe(n.slice(0,n.lastIndexOf("@",n.search(/\s|$/))),n.slice(n.lastIndexOf("@",n.search(/\s|$/))+1))&&!/^(?:mailto|sips?|xmpp|im|acct):/i.test(n)||Vn.test(n)||Kn.test(n)||/["']?sonar\.login["']?\s*[:=]\s*["']?[^\s"',}]{8,}/.test(n)||npl.test(n)||/\bauthorization\s*[:=]\s*["']?[a-z][a-z0-9_-]*\s+[A-Za-z0-9._~+\/=-]{8,}/i.test(n)||/\b(?:[Tt]oken|TOKEN)\s+(?=[A-Za-z0-9_~+=-]*[0-9])(?=[A-Za-z0-9_~+=-]*[A-Z])(?=([A-Za-z0-9_~+=-]{20,}))\1(?![\/.])/.test(n)||/\b(?:Bearer|Basic)\s+(?=[A-Za-z._~+\/=-]*[0-9]|(?:[A-Za-z0-9._~+\/=-]*?[a-z][A-Z](?![a-z])){2}|[A-Za-z0-9.-]*[_~+\/=])[A-Za-z0-9._~+\/=-]{8,}/.test(n)}

// --- uic (offset 176703366) ---
function uic({sandboxMasked:e=[]}={}){let n=e.filter((O)=>/^[A-Za-z_][A-Za-z0-9_]*$/.test(O)),s=`case "$__cc_name" in (${n.length>0?n.join("|"):"''__cc_none__"}) \\builtin true;; (*) \\builtin false;; esac`,i=je.map(N).concat(Ze.map((O)=>N(`${O}S`))).flatMap((O)=>[O,`${O}[_0-9]*`,`*_${O}`,`*_${O}[_0-9]*`]).concat(ze.map(N).flatMap((O)=>[`*${O}`,`*${O}[_0-9]*`]),Xe.map(N).flatMap((O)=>[`*_${O}`,`*_${O}[_0-9]*`])).concat(on).join("|"),_=[...tit,...c6n(),"GITHUB_TOKEN","GH_TOKEN"],u=_.join(" "),a=_.map((O)=>O.toUpperCase()).join(" "),d=`__cc_uc=; ( LC_ALL=C \\builtin eval ': "\${__cc_uc^^}"' ) 2>/dev/null && __cc_uc=b; \\builtin test -n "$__cc_uc" || { ( LC_ALL=C \\builtin eval ': "\${(U)__cc_uc}"' ) 2>/dev/null && __cc_uc=z; } || \\builtin true`,E=`__cc_upper="$__cc_name"; case "$__cc_uc" in b) LC_ALL=C \\builtin eval '__cc_upper="\${__cc_name^^}"';; z) LC_ALL=C \\builtin eval '__cc_upper="\${(U)__cc_name}"';; esac`,T=`{ ! ${s} && (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; }`,S='\\builtin eval "__cc_set=\\${$__cc_name+x}"; \\builtin test -n "$__cc_set"',I="{ \\builtin compgen -v || \\builtin set; }",f=Be.map((O)=>`__cc_fold="\${__cc_fold//${O}/${O[0]+O.slice(1).toLowerCase()}}"`).join("; "),g=(O,U="__cc_fold")=>`__cc_fold="\${${O}}"; ${f}; __cc_split=; __cc_prev=; __cc_i=0; while \\builtin test "$__cc_i" -lt "\${#${U}}"; do __cc_c="\${${U}:$__cc_i:1}"; case "$__cc_prev$__cc_c" in [[:lower:][:digit:]][[:upper:]]) __cc_split="\${__cc_split}_";; [[:upper:]][[:upper:]]) case "\${${U}:$((__cc_i+1)):1}" in [[:lower:]]) __cc_split="\${__cc_split}_";; esac;; esac; __cc_split="$__cc_split$__cc_c"; __cc_prev="$__cc_c"; __cc_i=$((__cc_i+1)); done; case "$__cc_split" in ''|${i}) ${T};; esac`,R=g("__cc_name"),C="__cc_ncm=; \\builtin shopt -q nocasematch && __cc_ncm=1; \\builtin shopt -u nocasematch || \\builtin true",X='\\builtin test -z "$__cc_ncm" || \\builtin shopt -s nocasematch || \\builtin true',z='{ (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }',Tr='{ (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; }',Nt=ve.join(" "),pe=[...tt,"GOFLAGS"].join(" "),Z=((O)=>`'${O.replace(/'/g,"'\\''")}'`)(X3t),mt=Object.entries(Object.entries(Ve).reduce((O,[U,J])=>((O[J]??=[]).push(U),O),{})).map(([O,U])=>{let J=[O,...Ye[O]??[]].map((ht)=>`\\\${${ht}:+x}`).join("");return`for __cc_name in ${U.join(" ")}; do \\builtin eval "__cc_val=\\\${$__cc_name-}"; \\builtin test "$__cc_val" = ${Z} || \\builtin continue; \\builtin eval "__cc_set=${J}"; \\builtin test -n "$__cc_set" || { __cc_name=${O}; __cc_r=${Z}; { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }; }; \\builtin break; done`}).join("; "),Sr="CARGO_REGISTRIES_*_INDEX|POETRY_REPOSITORIES_*_URL|[Cc]argo_[Rr]egistries_*_[Ii]ndex|npm_config_registry|[Nn][Pp][Mm]_[Cc][Oo][Nn][Ff][Ii][Gg]_[Rr][Ee][Gg][Ii][Ss][Tt][Rr][Yy]",Pt=`\\builtin eval "$({ \\builtin compgen -v || \\builtin set; } 2>/dev/null | while \\builtin read -r __cc_line; do __cc_v="\${__cc_line%%=*}"; __cc_v="\${__cc_v#${y}}"; case "$__cc_v" in (''|[0-9]*|*[!A-Za-z0-9_]*) ;; (CARGO_REGISTRIES_*_INDEX|POETRY_REPOSITORIES_*_URL|[Cc]argo_[Rr]egistries_*_[Ii]ndex|npm_config_registry|[Nn][Pp][Mm]_[Cc][Oo][Nn][Ff][Ii][Gg]_[Rr][Ee][Gg][Ii][Ss][Tt][Rr][Yy]) \\builtin printf '__cc_visit %s\\n' "$__cc_v";; esac; done)"`,Lt=`\\builtin eval "$({ \\builtin compgen -v || \\builtin set; } 2>/dev/null | while \\builtin read -r __cc_line; do __cc_v="\${__cc_line%%=*}"; case "$__cc_v" in (*[!A-Za-z0-9_]*) ;; (${y}*) \\builtin printf '\\\\builtin unset -v %s\\n' "$__cc_v";; esac; done)"`,Dt=`__cc_visit() { ${`__cc_name=$1; case "$__cc_name" in ''|[0-9]*|*[!A-Za-z0-9_]*) return 0;; esac; ! ${s} || return 0; \\builtin eval "__cc_k=\\\${${y}$__cc_name+x}; __cc_r=\\\${${y}$__cc_name-}; __cc_val=\\\${$__cc_name-}; __cc_has=\\\${$__cc_name+x}"; if \\builtin test -n "$__cc_k"; then \\builtin test "$__cc_has$__cc_val" = "x$__cc_r" || { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; }; else \\builtin test -n "$__cc_val" || return 0; case " ${pe} " in *" $__cc_name "*) { (\\builtin unset -v "$__cc_name") && \\builtin unset -v "$__cc_name"; };; *) __cc_r=${Z}; { (\\builtin unset -v "$__cc_name") && \\builtin eval "$__cc_name=\\$__cc_r; \\builtin export $__cc_name"; };; esac; fi; return 0`}; }; for __cc_n in ${Nt} ${pe}; do __cc_visit "$__cc_n"; done; ${Pt}; ${mt}; ${Lt}; \\builtin unset -f __cc_visit`;return`{ __cc_ncm=; \\builtin shopt -q nocasematch && __cc_ncm=1; \\builtin shopt -u nocasematch || \\builtin true; __cc_uc=; ( LC_ALL=C \\builtin eval ': "\${__cc_uc^^}"' ) 2>/dev/null && __cc_uc=b; \\builtin test -n "$__cc_uc" || { ( LC_ALL=C \\builtin eval ': "\${(U)__cc_uc}"' ) 2>/dev/null && __cc_uc=z; } || \\builtin true; while \\builtin read -r __cc_line; do __cc_name="\${__cc_line%%=*}"; case "$__cc_name" in ''|[0-9]*|*[!A-Za-z0-9_]*) \\builtin continue;; esac; __cc_upper="$__cc_name"; case "$__cc_uc" in b) LC_ALL=C \\builtin eval '__cc_upper="\${__cc_name^^}"';; z) LC_ALL=C \\builtin eval '__cc_upper="\${(U)__cc_name}"';; esac; case " ${a} " in *" $__cc_upper "*) ${T}; \\builtin continue;; esac; case "$__cc_name" in ${Hn}) ${T}; \\builtin continue;; esac; case "$__cc_name" in ${sn.join("|")}) ;; ${Dn}) __cc_rest="\${__cc_name#*_}"; case "$__cc_rest" in ${i}) ${T};; *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${g("__cc_rest")};; esac;; ${i}) ${T};; ${bn}) __cc_rest="\${__cc_name#*__}"; __cc_rest="\${__cc_rest//___/-}"; case "$__cc_rest" in *__*[A-Za-z][A-Za-z]) ${T};; *) case "$__cc_name" in *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${R};; esac;; esac;; ${Un}) ${T};; *[[:lower:][:digit:]][[:upper:]]*|*[[:upper:]][[:upper:]][[:lower:]]*) ${R};; esac; done < <({ \\builtin compgen -v || \\builtin set; }); for __cc_name in ${u}; do \\builtin eval "__cc_set=\\\${$__cc_name+x}"; \\builtin test -n "$__cc_set" && ${T}; done; ${Dt}; \\builtin test -z "$__cc_ncm" || \\builtin shopt -s nocasematch || \\builtin true; \\builtin unset -v __cc_line __cc_name __cc_rest __cc_set __cc_val __cc_r __cc_v __cc_k __cc_has __cc_n __cc_split __cc_fold __cc_prev __cc_i __cc_c __cc_ncm __cc_uc __cc_upper; \\builtin true; } 2>/dev/null`}function Q9e(e={}){let n={...process.env,...e},o=new Set(tpl(n));for(let[s,i]of Object.entries(n))if(i!==void 0&&!J3t(s)&&!d6n(s)&&z_r(s,"")===void 0&&G_r(s,typeof i==="string"?i:String(i)))o.add(s);return[...o]}function tpl(e){let n=new Set([...tit,...c6n(),"GITHUB_TOKEN","GH_TOKEN"]);for(let o of Object.keys(e))if(qFe(o)||rSn(o))n.add(o);return[...n]}function N(e){return[...e].map((n)=>n.toLowerCase()===n?n:`[${n}${n.toLowerCase()}]`).join("")}function L2(e){let n=e.length>W?e.slice(0,W):e,o=(i)=>{let _=i.search(/\s/),u=_===-1?i:i.slice(0,_),a=u.lastIndexOf("@");if(a===-1)return!1;let d=u.slice(0,a);if(Fe(d,u.slice(a+1)))return!1;return d.includes(":")||!/[/?#]/.test(d)&&Mn(d)},s=n.indexOf("://");while(s!==-1){if(s>0&&/[a-z0-9+.-]/i.test(n[s-1]??"")){if(o(n.slice(s+3)))return!0}s=n.indexOf("://",s+3)}if(n.startsWith("//")&&o(n.slice(2)))return!0;return/^[^\s/@:]+:(?!\/\/)(?![\\/])[^\s@]*@[^\s/@]+/.test(n)&&!/^[a-z]:[\\/]/i.test(n)&&!wn.test(n)&&!Fe(n.slice(0,n.lastIndexOf("@",n.search(/\s|$/))),n.slice(n.lastIndexOf("@",n.search(/\s|$/))+1))&&!/^(?:mailto|sips?|xmpp|im|acct):/i.test(n)||Vn.test(n)||Kn.test(n)||/["']?sonar\.login["']?\s*[:=]\s*["']?[^\s"',}]{8,}/.test(n)||npl.test(n)||/\bauthorization\s*[:=]\s*["']?[a-z][a-z0-9_-]*\s+[A-Za-z0-9._~+\/=-]{8,}/i.test(n)||/\b(?:[Tt]oken|TOKEN)\s+(?=[A-Za-z0-9_~+=-]*[0-9])(?=[A-Za-z0-9_~+=-]*[A-Z])(?=([A-Za-z0-9_~+=-]{20,}))\1(?![\/.])/.test(n)||/\b(?:Bearer|Basic)\s+(?=[A-Za-z._~+\/=-]*[0-9]|(?:[A-Za-z0-9._~+\/=-]*?[a-z][A-Z](?![a-z])){2}|[A-Za-z0-9.-]*[_~+\/=])[A-Za-z0-9._~+\/=-]{8,}/.test(n)}

// --- Q9e (offset 176709731) ---
function Q9e(e={}){let n={...process.env,...e},o=new Set(tpl(n));for(let[s,i]of Object.entries(n))if(i!==void 0&&!J3t(s)&&!d6n(s)&&z_r(s,"")===void 0&&G_r(s,typeof i==="string"?i:String(i)))o.add(s);return[...o]}function tpl(e){let n=new Set([...tit,...c6n(),"GITHUB_TOKEN","GH_TOKEN"]);for(let o of Object.keys(e))if(qFe(o)||rSn(o))n.add(o);return[...n]}function N(e){return[...e].map((n)=>n.toLowerCase()===n?n:`[${n}${n.toLowerCase()}]`).join("")}function L2(e){let n=e.length>W?e.slice(0,W):e,o=(i)=>{let _=i.search(/\s/),u=_===-1?i:i.slice(0,_),a=u.lastIndexOf("@");if(a===-1)return!1;let d=u.slice(0,a);if(Fe(d,u.slice(a+1)))return!1;return d.includes(":")||!/[/?#]/.test(d)&&Mn(d)},s=n.indexOf("://");while(s!==-1){if(s>0&&/[a-z0-9+.-]/i.test(n[s-1]??"")){if(o(n.slice(s+3)))return!0}s=n.indexOf("://",s+3)}if(n.startsWith("//")&&o(n.slice(2)))return!0;return/^[^\s/@:]+:(?!\/\/)(?![\\/])[^\s@]*@[^\s/@]+/.test(n)&&!/^[a-z]:[\\/]/i.test(n)&&!wn.test(n)&&!Fe(n.slice(0,n.lastIndexOf("@",n.search(/\s|$/))),n.slice(n.lastIndexOf("@",n.search(/\s|$/))+1))&&!/^(?:mailto|sips?|xmpp|im|acct):/i.test(n)||Vn.test(n)||Kn.test(n)||/["']?sonar\.login["']?\s*[:=]\s*["']?[^\s"',}]{8,}/.test(n)||npl.test(n)||/\bauthorization\s*[:=]\s*["']?[a-z][a-z0-9_-]*\s+[A-Za-z0-9._~+\/=-]{8,}/i.test(n)||/\b(?:[Tt]oken|TOKEN)\s+(?=[A-Za-z0-9_~+=-]*[0-9])(?=[A-Za-z0-9_~+=-]*[A-Z])(?=([A-Za-z0-9_~+=-]{20,}))\1(?![\/.])/.test(n)||/\b(?:Bearer|Basic)\s+(?=[A-Za-z._~+\/=-]*[0-9]|(?:[A-Za-z0-9._~+\/=-]*?[a-z][A-Z](?![a-z])){2}|[A-Za-z0-9.-]*[_~+\/=])[A-Za-z0-9._~+\/=-]{8,}/.test(n)}

// --- tpl (offset 176709943) ---
function tpl(e){let n=new Set([...tit,...c6n(),"GITHUB_TOKEN","GH_TOKEN"]);for(let o of Object.keys(e))if(qFe(o)||rSn(o))n.add(o);return[...n]}function N(e){return[...e].map((n)=>n.toLowerCase()===n?n:`[${n}${n.toLowerCase()}]`).join("")}function L2(e){let n=e.length>W?e.slice(0,W):e,o=(i)=>{let _=i.search(/\s/),u=_===-1?i:i.slice(0,_),a=u.lastIndexOf("@");if(a===-1)return!1;let d=u.slice(0,a);if(Fe(d,u.slice(a+1)))return!1;return d.includes(":")||!/[/?#]/.test(d)&&Mn(d)},s=n.indexOf("://");while(s!==-1){if(s>0&&/[a-z0-9+.-]/i.test(n[s-1]??"")){if(o(n.slice(s+3)))return!0}s=n.indexOf("://",s+3)}if(n.startsWith("//")&&o(n.slice(2)))return!0;return/^[^\s/@:]+:(?!\/\/)(?![\\/])[^\s@]*@[^\s/@]+/.test(n)&&!/^[a-z]:[\\/]/i.test(n)&&!wn.test(n)&&!Fe(n.slice(0,n.lastIndexOf("@",n.search(/\s|$/))),n.slice(n.lastIndexOf("@",n.search(/\s|$/))+1))&&!/^(?:mailto|sips?|xmpp|im|acct):/i.test(n)||Vn.test(n)||Kn.test(n)||/["']?sonar\.login["']?\s*[:=]\s*["']?[^\s"',}]{8,}/.test(n)||npl.test(n)||/\bauthorization\s*[:=]\s*["']?[a-z][a-z0-9_-]*\s+[A-Za-z0-9._~+\/=-]{8,}/i.test(n)||/\b(?:[Tt]oken|TOKEN)\s+(?=[A-Za-z0-9_~+=-]*[0-9])(?=[A-Za-z0-9_~+=-]*[A-Z])(?=([A-Za-z0-9_~+=-]{20,}))\1(?![\/.])/.test(n)||/\b(?:Bearer|Basic)\s+(?=[A-Za-z._~+\/=-]*[0-9]|(?:[A-Za-z0-9._~+\/=-]*?[a-z][A-Z](?![a-z])){2}|[A-Za-z0-9.-]*[_~+\/=])[A-Za-z0-9._~+\/=-]{8,}/.test(n)}

// --- N (offset 176710086) ---
function N(e){return[...e].map((n)=>n.toLowerCase()===n?n:`[${n}${n.toLowerCase()}]`).join("")}function L2(e){let n=e.length>W?e.slice(0,W):e,o=(i)=>{let _=i.search(/\s/),u=_===-1?i:i.slice(0,_),a=u.lastIndexOf("@");if(a===-1)return!1;let d=u.slice(0,a);if(Fe(d,u.slice(a+1)))return!1;return d.includes(":")||!/[/?#]/.test(d)&&Mn(d)},s=n.indexOf("://");while(s!==-1){if(s>0&&/[a-z0-9+.-]/i.test(n[s-1]??"")){if(o(n.slice(s+3)))return!0}s=n.indexOf("://",s+3)}if(n.startsWith("//")&&o(n.slice(2)))return!0;return/^[^\s/@:]+:(?!\/\/)(?![\\/])[^\s@]*@[^\s/@]+/.test(n)&&!/^[a-z]:[\\/]/i.test(n)&&!wn.test(n)&&!Fe(n.slice(0,n.lastIndexOf("@",n.search(/\s|$/))),n.slice(n.lastIndexOf("@",n.search(/\s|$/))+1))&&!/^(?:mailto|sips?|xmpp|im|acct):/i.test(n)||Vn.test(n)||Kn.test(n)||/["']?sonar\.login["']?\s*[:=]\s*["']?[^\s"',}]{8,}/.test(n)||npl.test(n)||/\bauthorization\s*[:=]\s*["']?[a-z][a-z0-9_-]*\s+[A-Za-z0-9._~+\/=-]{8,}/i.test(n)||/\b(?:[Tt]oken|TOKEN)\s+(?=[A-Za-z0-9_~+=-]*[0-9])(?=[A-Za-z0-9_~+=-]*[A-Z])(?=([A-Za-z0-9_~+=-]{20,}))\1(?![\/.])/.test(n)||/\b(?:Bearer|Basic)\s+(?=[A-Za-z._~+\/=-]*[0-9]|(?:[A-Za-z0-9._~+\/=-]*?[a-z][A-Z](?![a-z])){2}|[A-Za-z0-9.-]*[_~+\/=])[A-Za-z0-9._~+\/=-]{8,}/.test(n)}

// --- L2 (offset 176710181) ---
function L2(e){let n=e.length>W?e.slice(0,W):e,o=(i)=>{let _=i.search(/\s/),u=_===-1?i:i.slice(0,_),a=u.lastIndexOf("@");if(a===-1)return!1;let d=u.slice(0,a);if(Fe(d,u.slice(a+1)))return!1;return d.includes(":")||!/[/?#]/.test(d)&&Mn(d)},s=n.indexOf("://");while(s!==-1){if(s>0&&/[a-z0-9+.-]/i.test(n[s-1]??"")){if(o(n.slice(s+3)))return!0}s=n.indexOf("://",s+3)}if(n.startsWith("//")&&o(n.slice(2)))return!0;return/^[^\s/@:]+:(?!\/\/)(?![\\/])[^\s@]*@[^\s/@]+/.test(n)&&!/^[a-z]:[\\/]/i.test(n)&&!wn.test(n)&&!Fe(n.slice(0,n.lastIndexOf("@",n.search(/\s|$/))),n.slice(n.lastIndexOf("@",n.search(/\s|$/))+1))&&!/^(?:mailto|sips?|xmpp|im|acct):/i.test(n)||Vn.test(n)||Kn.test(n)||/["']?sonar\.login["']?\s*[:=]\s*["']?[^\s"',}]{8,}/.test(n)||npl.test(n)||/\bauthorization\s*[:=]\s*["']?[a-z][a-z0-9_-]*\s+[A-Za-z0-9._~+\/=-]{8,}/i.test(n)||/\b(?:[Tt]oken|TOKEN)\s+(?=[A-Za-z0-9_~+=-]*[0-9])(?=[A-Za-z0-9_~+=-]*[A-Z])(?=([A-Za-z0-9_~+=-]{20,}))\1(?![\/.])/.test(n)||/\b(?:Bearer|Basic)\s+(?=[A-Za-z._~+\/=-]*[0-9]|(?:[A-Za-z0-9._~+\/=-]*?[a-z][A-Z](?![a-z])){2}|[A-Za-z0-9.-]*[_~+\/=])[A-Za-z0-9._~+\/=-]{8,}/.test(n)}

// --- at (offset 176850687) ---
function at(e){return Object.keys(e).reduce((n,o)=>{let s=e[o];return{...n,[o]:Array.isArray(s)?[...s]:s}},{})}class de{statusCode;reason;headers;body;constructor(e){this.statusCode=e.statusCode,this.reason=e.reason,this.headers=e.headers||{},this.body=e.body}static isInstance(e){if(!e)return!1;let n=e;return typeof n.statusCode==="number"&&typeof n.headers==="object"}}function ut(e){return/^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(e)}lt.Field=ue;lt.Fields=le;lt.HttpRequest=D;lt.HttpResponse=de;lt.getHttpHandlerExtensionConfiguration=it;lt.isValidHostname=ut;lt.resolveHttpHandlerRuntimeConfig=ct}

// --- ut (offset 176851059) ---
function ut(e){return/^[a-z0-9][a-z0-9\.\-]*[a-z0-9]$/.test(e)}lt.Field=ue;lt.Fields=le;lt.HttpRequest=D;lt.HttpResponse=de;lt.getHttpHandlerExtensionConfiguration=it;lt.isValidHostname=ut;lt.resolveHttpHandlerRuntimeConfig=ct}

// --- Pt (offset 176851539) ---
function Pt(e){let n=[];for(let o of Object.keys(e).sort()){let s=e[o];if(o=K.escapeUri(o),Array.isArray(s))for(let i=0,c=s.length;i<c;i++)n.push(`${o}=${K.escapeUri(s[i])}`);else{let i=o;if(s||typeof s==="string")i+=`=${K.escapeUri(s)}`;n.push(i)}}return n.join("&")}wt.buildQueryString=Pt}

// --- Ee (offset 176853683) ---
function Ee(e,n,o=me,s=!1){let i=n.headers??{},c=i.Expect||i.expect,u=-1,l=!0;if(!s&&c==="100-continue")l=await Promise.race([new Promise((p)=>{u=Number(S.setTimeout(()=>p(!0),Math.max(me,o)))}),new Promise((p)=>{e.on("continue",()=>{S.clearTimeout(u),p(!0)}),e.on("response",()=>{S.clearTimeout(u),p(!1)}),e.on("error",()=>{S.clearTimeout(u),p(!1)})})]);if(l)Dt(e,n.body)}function Dt(e,n){if(n instanceof Ce.Readable){n.pipe(e);return}if(n){if(Buffer.isBuffer(n)||typeof n==="string"){e.end(n);return}let o=n;if(typeof o==="object"&&o.buffer&&typeof o.byteOffset==="number"&&typeof o.byteLength==="number"){e.end(Buffer.from(o.buffer,o.byteOffset,o.byteLength));return}e.end(Buffer.from(n));return}e.end()}var Mt=0;class B{config;configProvider;socketWarningTimestamp=0;externalAgent=!1;metadata={handlerProtocol:"http/1.1"};static create(e){if(typeof e?.handle==="function")return e;return new B(e)}static checkSocketUsage(e,n,o=console){let{sockets:s,requests:i,maxSockets:c}=e;if(typeof c!=="number"||c===1/0)return n;let u=15000;if(Date.now()-u<n)return n;if(s&&i)for(let l in s){let p=s[l]?.length??0,f=i[l]?.length??0;if(p>=c&&f>=2*c)return o?.warn?.(`@smithy/node-http-handler:WARN - socket usage at capacity=${p} and ${f} additional requests are enqueued.
See https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html
or increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config.`),Date.now()}return n}constructor(e){this.configProvider=new Promise((n,o)=>{if(typeof e==="function")e().then((s)=>{n(this.resolveDefaultConfig(s))}).catch(o);else n(this.resolveDefaultConfig(e))})}resolveDefaultConfig(e){let{requestTimeout:n,connectionTimeout:o,socketTimeout:s,socketAcquisitionWarningTimeout:i,httpAgent:c,httpsAgent:u,throwOnRequestTimeout:l}=e||{},p=!0,f=50;return{connectionTimeout:o,requestTimeout:n,socketTimeout:s,socketAcquisitionWarningTimeout:i,throwOnRequestTimeout:l,httpAgent:(()=>{if(c instanceof M.Agent||typeof c?.destroy==="function")return this.externalAgent=!0,c;return new M.Agent({keepAlive:!0,maxSockets:50,...c})})(),httpsAgent:(()=>{if(u instanceof F.Agent||typeof u?.destroy==="function")return this.externalAgent=!0,u;return new F.Agent({keepAlive:!0,maxSockets:50,...u})})(),logger:console}}destroy(){this.config?.httpAgent?.destroy(),this.config?.httpsAgent?.destroy()}async handle(e,{abortSignal:n,requestTimeout:o}={}){if(!this.config)this.config=await this.configProvider;return new Promise((s,i)=>{let c=this.config,u=void 0,l=[],p=async(g)=>{await u,l.forEach(S.clearTimeout),s(g)},f=async(g)=>{await u,l.forEach(S.clearTimeout),i(g)};if(n?.aborted){let g=Error("Request aborted");g.name="AbortError",f(g);return}let h=e.protocol==="https:",m=e.headers??{},C=(m.Expect??m.expect)==="100-continue",A=h?c.httpsAgent:c.httpAgent;if(C&&!this.externalAgent)A=new(h?F.Agent:M.Agent)({keepAlive:!1,maxSockets:1/0});l.push(S.setTimeout(()=>{this.socketWarningTimestamp=B.checkSocketUsage(A,this.socketWarningTimestamp,c.logger)},c.socketAcquisitionWarningTimeout??(c.requestTimeout??2000)+(c.connectionTimeout??1000)));let P=xe.buildQueryString(e.query||{}),R=void 0;if(e.username!=null||e.password!=null){let g=e.username??"",y=e.password??"";R=`${g}:${y}`}let b=e.path;if(P)b+=`?${P}`;if(e.fragment)b+=`#${e.fragment}`;let w=e.hostname??"";if(w[0]==="["&&w.endsWith("]"))w=e.hostname.slice(1,-1);else w=e.hostname;let k={headers:e.headers,host:w,method:e.method,path:b,port:e.port,agent:A,auth:R},E=(h?F.request:M.request)(k,(g)=>{let y=new ye.HttpResponse({statusCode:g.statusCode||-1,reason:g.statusMessage,headers:Ae(g.headers),body:g});p({response:y})});if(E.on("error",(g)=>{if(Ht.includes(g.code))f(Object.assign(g,{name:"TimeoutError"}));else f(g)}),n){let g=()=>{E.destroy();let y=Error("Request aborted");y.name="AbortError",f(y)};if(typeof n.addEventListener==="function"){let y=n;y.addEventListener("abort",g,{once:!0}),E.once("close",()=>y.removeEventListener("abort",g))}else n.onabort=g}let v=o??c.requestTimeout;l.push(Rt(E,f,c.connectionTimeout)),l.push(kt(E,f,v,c.throwOnRequestTimeout,c.logger??console)),l.push(Ut(E,f,c.socketTimeout));let L=k.agent;if(typeof L==="object"&&"keepAlive"in L)l.push(It(E,{keepAlive:L.keepAlive,keepAliveMsecs:L.keepAliveMsecs}));u=Ee(E,e,v,this.externalAgent).catch((g)=>(l.forEach(S.clearTimeout),i(g)))})}updateHttpClientConfig(e,n){this.config=void 0,this.configProvider=this.configProvider.then((o)=>({...o,[e]:n}))}httpHandlerConfigs(){return this.config??{}}}class Se{sessions=[];constructor(e){this.sessions=e??[]}poll(){if(this.sessions.length>0)return this.sessions.shift()}offerLast(e){this.sessions.push(e)}contains(e){return this.sessions.includes(e)}remove(e){this.sessions=this.sessions.filter((n)=>n!==e)}[Symbol.iterator](){return this.sessions[Symbol.iterator]()}destroy(e){for(let n of this.sessions)if(n===e){if(!n.destroyed)n.destroy()}}}class Te{constructor(e){if(this.config=e,this.config.maxConcurrency&&this.config.maxConcurrency<=0)throw RangeError("maxConcurrency must be greater than zero.")}config;sessionCache=new Map;lease(e,n){let o=this.getUrlString(e),s=this.sessionCache.get(o);if(s){let l=s.poll();if(l&&!this.config.disableConcurrency)return l}let i=Y.connect(o);if(this.config.maxConcurrency)i.settings({maxConcurrentStreams:this.config.maxConcurrency},(l)=>{if(l)throw Error("Fail to set maxConcurrentStreams to "+this.config.maxConcurrency+"when creating new session for "+e.destination.toString())});i.unref();let c=()=>{i.destroy(),this.deleteSession(o,i)};if(i.on("goaway",c),i.on("error",c),i.on("frameError",c),i.on("close",()=>this.deleteSession(o,i)),n.requestTimeout)i.setTimeout(n.requestTimeout,c);let u=this.sessionCache.get(o)||new Se;return u.offerLast(i),this.sessionCache.set(o,u),i}deleteSession(e,n){let o=this.sessionCache.get(e);if(!o)return;if(!o.contains(n))return;o.remove(n),this.sessionCache.set(e,o)}release(e,n){let o=this.getUrlString(e);this.sessionCache.get(o)?.offerLast(n)}destroy(){for(let[e,n]of this.sessionCache){for(let o of n){if(!o.destroyed)o.destroy();n.remove(o)}this.sessionCache.delete(e)}}setMaxConcurrentStreams(e){if(e&&e<=0)throw RangeError("maxConcurrentStreams must be greater than zero.");this.config.maxConcurrency=e}setDisableConcurrentStreams(e){this.config.disableConcurrency=e}getUrlString(e){return e.destination.toString()}}class X{config;configProvider;metadata={handlerProtocol:"h2"};connectionManager=new Te({});static create(e){if(typeof e?.handle==="function")return e;return new X(e)}constructor(e){this.configProvider=new Promise((n,o)=>{if(typeof e==="function")e().then((s)=>{n(s||{})}).catch(o);else n(e||{})})}destroy(){this.connectionManager.destroy()}async handle(e,{abortSignal:n,requestTimeout:o}={}){if(!this.config){if(this.config=await this.configProvider,this.connectionManager.setDisableConcurrentStreams(this.config.disableConcurrentStreams||!1),this.config.maxConcurrentStreams)this.connectionManager.setMaxConcurrentStreams(this.config.maxConcurrentStreams)}let{requestTimeout:s,disableConcurrentStreams:i}=this.config,c=o??s;return new Promise((u,l)=>{let p=!1,f=void 0,h=async(x)=>{await f,u(x)},m=async(x)=>{await f,l(x)};if(n?.aborted){p=!0;let x=Error("Request aborted");x.name="AbortError",m(x);return}let{hostname:C,method:A,port:P,protocol:R,query:b}=e,w="";if(e.username!=null||e.password!=null){let x=e.username??"",_=e.password??"";w=`${x}:${_}@`}let k=`${R}//${w}${C}${P?`:${P}`:""}`,ae={destination:new URL(k)},E=this.connectionManager.lease(ae,{requestTimeout:this.config?.sessionTimeout,disableConcurrentStreams:i||!1}),v=(x)=>{if(i)this.destroySession(E);p=!0,m(x)},L=xe.buildQueryString(b||{}),g=e.path;if(L)g+=`?${L}`;if(e.fragment)g+=`#${e.fragment}`;let y=E.request({...e.headers,[Y.constants.HTTP2_HEADER_PATH]:g,[Y.constants.HTTP2_HEADER_METHOD]:A});if(E.ref(),y.on("response",(x)=>{let _=new ye.HttpResponse({statusCode:x[":status"]||-1,headers:Ae(x),body:y});if(p=!0,h({response:_}),i)E.close(),this.connectionManager.deleteSession(k,E)}),c)y.setTimeout(c,()=>{y.close();let x=Error(`Stream timed out because of no activity for ${c} ms`);x.name="TimeoutError",v(x)});if(n){let x=()=>{y.close();let _=Error("Request aborted");_.name="AbortError",v(_)};if(typeof n.addEventListener==="function"){let _=n;_.addEventListener("abort",x,{once:!0}),y.once("close",()=>_.removeEventListener("abort",x))}else n.onabort=x}y.on("frameError",(x,_,ot)=>{v(Error(`Frame type id ${x} in stream id ${ot} has failed with code ${_}.`))}),y.on("error",v),y.on("aborted",()=>{v(Error(`HTTP/2 stream is abnormally aborted in mid-communication with result code ${y.rstCode}.`))}),y.on("close",()=>{if(E.unref(),i)E.destroy();if(!p)v(Error("Unexpected error: http2 request did not get a response"))}),f=Ee(y,e,c)})}updateHttpClientConfig(e,n){this.config=void 0,this.configProvider=this.configProvider.then((o)=>({...o,[e]:n}))}httpHandlerConfigs(){return this.config??{}}destroySession(e){if(!e.destroyed)e.destroy()}}class Pe extends Ce.Writable{bufferedBytes=[];_write(e,n,o){this.bufferedBytes.push(e),o()}}var Ft=(e)=>{if($t(e))return Bt(e);return new Promise((n,o)=>{let s=new Pe;e.pipe(s),e.on("error",(i)=>{s.end(),o(i)}),s.on("error",o),s.on("finish",function(){let i=new Uint8Array(Buffer.concat(this.bufferedBytes));n(i)})})},$t=(e)=>typeof ReadableStream==="function"&&e instanceof ReadableStream;async function Bt(e){let n=[],o=e.getReader(),s=!1,i=0;while(!s){let{done:l,value:p}=await o.read();if(p)n.push(p),i+=p.length;s=l}let c=new Uint8Array(i),u=0;for(let l of n)c.set(l,u),u+=l.length;return c}jt.DEFAULT_REQUEST_TIMEOUT=Mt;jt.NodeHttp2Handler=X;jt.NodeHttpHandler=B;jt.streamCollector=Ft}

// --- Dt (offset 176854056) ---
function Dt(e,n){if(n instanceof Ce.Readable){n.pipe(e);return}if(n){if(Buffer.isBuffer(n)||typeof n==="string"){e.end(n);return}let o=n;if(typeof o==="object"&&o.buffer&&typeof o.byteOffset==="number"&&typeof o.byteLength==="number"){e.end(Buffer.from(o.buffer,o.byteOffset,o.byteLength));return}e.end(Buffer.from(n));return}e.end()}var Mt=0;class B{config;configProvider;socketWarningTimestamp=0;externalAgent=!1;metadata={handlerProtocol:"http/1.1"};static create(e){if(typeof e?.handle==="function")return e;return new B(e)}static checkSocketUsage(e,n,o=console){let{sockets:s,requests:i,maxSockets:c}=e;if(typeof c!=="number"||c===1/0)return n;let u=15000;if(Date.now()-u<n)return n;if(s&&i)for(let l in s){let p=s[l]?.length??0,f=i[l]?.length??0;if(p>=c&&f>=2*c)return o?.warn?.(`@smithy/node-http-handler:WARN - socket usage at capacity=${p} and ${f} additional requests are enqueued.
See https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html
or increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config.`),Date.now()}return n}constructor(e){this.configProvider=new Promise((n,o)=>{if(typeof e==="function")e().then((s)=>{n(this.resolveDefaultConfig(s))}).catch(o);else n(this.resolveDefaultConfig(e))})}resolveDefaultConfig(e){let{requestTimeout:n,connectionTimeout:o,socketTimeout:s,socketAcquisitionWarningTimeout:i,httpAgent:c,httpsAgent:u,throwOnRequestTimeout:l}=e||{},p=!0,f=50;return{connectionTimeout:o,requestTimeout:n,socketTimeout:s,socketAcquisitionWarningTimeout:i,throwOnRequestTimeout:l,httpAgent:(()=>{if(c instanceof M.Agent||typeof c?.destroy==="function")return this.externalAgent=!0,c;return new M.Agent({keepAlive:!0,maxSockets:50,...c})})(),httpsAgent:(()=>{if(u instanceof F.Agent||typeof u?.destroy==="function")return this.externalAgent=!0,u;return new F.Agent({keepAlive:!0,maxSockets:50,...u})})(),logger:console}}destroy(){this.config?.httpAgent?.destroy(),this.config?.httpsAgent?.destroy()}async handle(e,{abortSignal:n,requestTimeout:o}={}){if(!this.config)this.config=await this.configProvider;return new Promise((s,i)=>{let c=this.config,u=void 0,l=[],p=async(g)=>{await u,l.forEach(S.clearTimeout),s(g)},f=async(g)=>{await u,l.forEach(S.clearTimeout),i(g)};if(n?.aborted){let g=Error("Request aborted");g.name="AbortError",f(g);return}let h=e.protocol==="https:",m=e.headers??{},C=(m.Expect??m.expect)==="100-continue",A=h?c.httpsAgent:c.httpAgent;if(C&&!this.externalAgent)A=new(h?F.Agent:M.Agent)({keepAlive:!1,maxSockets:1/0});l.push(S.setTimeout(()=>{this.socketWarningTimestamp=B.checkSocketUsage(A,this.socketWarningTimestamp,c.logger)},c.socketAcquisitionWarningTimeout??(c.requestTimeout??2000)+(c.connectionTimeout??1000)));let P=xe.buildQueryString(e.query||{}),R=void 0;if(e.username!=null||e.password!=null){let g=e.username??"",y=e.password??"";R=`${g}:${y}`}let b=e.path;if(P)b+=`?${P}`;if(e.fragment)b+=`#${e.fragment}`;let w=e.hostname??"";if(w[0]==="["&&w.endsWith("]"))w=e.hostname.slice(1,-1);else w=e.hostname;let k={headers:e.headers,host:w,method:e.method,path:b,port:e.port,agent:A,auth:R},E=(h?F.request:M.request)(k,(g)=>{let y=new ye.HttpResponse({statusCode:g.statusCode||-1,reason:g.statusMessage,headers:Ae(g.headers),body:g});p({response:y})});if(E.on("error",(g)=>{if(Ht.includes(g.code))f(Object.assign(g,{name:"TimeoutError"}));else f(g)}),n){let g=()=>{E.destroy();let y=Error("Request aborted");y.name="AbortError",f(y)};if(typeof n.addEventListener==="function"){let y=n;y.addEventListener("abort",g,{once:!0}),E.once("close",()=>y.removeEventListener("abort",g))}else n.onabort=g}let v=o??c.requestTimeout;l.push(Rt(E,f,c.connectionTimeout)),l.push(kt(E,f,v,c.throwOnRequestTimeout,c.logger??console)),l.push(Ut(E,f,c.socketTimeout));let L=k.agent;if(typeof L==="object"&&"keepAlive"in L)l.push(It(E,{keepAlive:L.keepAlive,keepAliveMsecs:L.keepAliveMsecs}));u=Ee(E,e,v,this.externalAgent).catch((g)=>(l.forEach(S.clearTimeout),i(g)))})}updateHttpClientConfig(e,n){this.config=void 0,this.configProvider=this.configProvider.then((o)=>({...o,[e]:n}))}httpHandlerConfigs(){return this.config??{}}}class Se{sessions=[];constructor(e){this.sessions=e??[]}poll(){if(this.sessions.length>0)return this.sessions.shift()}offerLast(e){this.sessions.push(e)}contains(e){return this.sessions.includes(e)}remove(e){this.sessions=this.sessions.filter((n)=>n!==e)}[Symbol.iterator](){return this.sessions[Symbol.iterator]()}destroy(e){for(let n of this.sessions)if(n===e){if(!n.destroyed)n.destroy()}}}class Te{constructor(e){if(this.config=e,this.config.maxConcurrency&&this.config.maxConcurrency<=0)throw RangeError("maxConcurrency must be greater than zero.")}config;sessionCache=new Map;lease(e,n){let o=this.getUrlString(e),s=this.sessionCache.get(o);if(s){let l=s.poll();if(l&&!this.config.disableConcurrency)return l}let i=Y.connect(o);if(this.config.maxConcurrency)i.settings({maxConcurrentStreams:this.config.maxConcurrency},(l)=>{if(l)throw Error("Fail to set maxConcurrentStreams to "+this.config.maxConcurrency+"when creating new session for "+e.destination.toString())});i.unref();let c=()=>{i.destroy(),this.deleteSession(o,i)};if(i.on("goaway",c),i.on("error",c),i.on("frameError",c),i.on("close",()=>this.deleteSession(o,i)),n.requestTimeout)i.setTimeout(n.requestTimeout,c);let u=this.sessionCache.get(o)||new Se;return u.offerLast(i),this.sessionCache.set(o,u),i}deleteSession(e,n){let o=this.sessionCache.get(e);if(!o)return;if(!o.contains(n))return;o.remove(n),this.sessionCache.set(e,o)}release(e,n){let o=this.getUrlString(e);this.sessionCache.get(o)?.offerLast(n)}destroy(){for(let[e,n]of this.sessionCache){for(let o of n){if(!o.destroyed)o.destroy();n.remove(o)}this.sessionCache.delete(e)}}setMaxConcurrentStreams(e){if(e&&e<=0)throw RangeError("maxConcurrentStreams must be greater than zero.");this.config.maxConcurrency=e}setDisableConcurrentStreams(e){this.config.disableConcurrency=e}getUrlString(e){return e.destination.toString()}}class X{config;configProvider;metadata={handlerProtocol:"h2"};connectionManager=new Te({});static create(e){if(typeof e?.handle==="function")return e;return new X(e)}constructor(e){this.configProvider=new Promise((n,o)=>{if(typeof e==="function")e().then((s)=>{n(s||{})}).catch(o);else n(e||{})})}destroy(){this.connectionManager.destroy()}async handle(e,{abortSignal:n,requestTimeout:o}={}){if(!this.config){if(this.config=await this.configProvider,this.connectionManager.setDisableConcurrentStreams(this.config.disableConcurrentStreams||!1),this.config.maxConcurrentStreams)this.connectionManager.setMaxConcurrentStreams(this.config.maxConcurrentStreams)}let{requestTimeout:s,disableConcurrentStreams:i}=this.config,c=o??s;return new Promise((u,l)=>{let p=!1,f=void 0,h=async(x)=>{await f,u(x)},m=async(x)=>{await f,l(x)};if(n?.aborted){p=!0;let x=Error("Request aborted");x.name="AbortError",m(x);return}let{hostname:C,method:A,port:P,protocol:R,query:b}=e,w="";if(e.username!=null||e.password!=null){let x=e.username??"",_=e.password??"";w=`${x}:${_}@`}let k=`${R}//${w}${C}${P?`:${P}`:""}`,ae={destination:new URL(k)},E=this.connectionManager.lease(ae,{requestTimeout:this.config?.sessionTimeout,disableConcurrentStreams:i||!1}),v=(x)=>{if(i)this.destroySession(E);p=!0,m(x)},L=xe.buildQueryString(b||{}),g=e.path;if(L)g+=`?${L}`;if(e.fragment)g+=`#${e.fragment}`;let y=E.request({...e.headers,[Y.constants.HTTP2_HEADER_PATH]:g,[Y.constants.HTTP2_HEADER_METHOD]:A});if(E.ref(),y.on("response",(x)=>{let _=new ye.HttpResponse({statusCode:x[":status"]||-1,headers:Ae(x),body:y});if(p=!0,h({response:_}),i)E.close(),this.connectionManager.deleteSession(k,E)}),c)y.setTimeout(c,()=>{y.close();let x=Error(`Stream timed out because of no activity for ${c} ms`);x.name="TimeoutError",v(x)});if(n){let x=()=>{y.close();let _=Error("Request aborted");_.name="AbortError",v(_)};if(typeof n.addEventListener==="function"){let _=n;_.addEventListener("abort",x,{once:!0}),y.once("close",()=>_.removeEventListener("abort",x))}else n.onabort=x}y.on("frameError",(x,_,ot)=>{v(Error(`Frame type id ${x} in stream id ${ot} has failed with code ${_}.`))}),y.on("error",v),y.on("aborted",()=>{v(Error(`HTTP/2 stream is abnormally aborted in mid-communication with result code ${y.rstCode}.`))}),y.on("close",()=>{if(E.unref(),i)E.destroy();if(!p)v(Error("Unexpected error: http2 request did not get a response"))}),f=Ee(y,e,c)})}updateHttpClientConfig(e,n){this.config=void 0,this.configProvider=this.configProvider.then((o)=>({...o,[e]:n}))}httpHandlerConfigs(){return this.config??{}}destroySession(e){if(!e.destroyed)e.destroy()}}class Pe extends Ce.Writable{bufferedBytes=[];_write(e,n,o){this.bufferedBytes.push(e),o()}}var Ft=(e)=>{if($t(e))return Bt(e);return new Promise((n,o)=>{let s=new Pe;e.pipe(s),e.on("error",(i)=>{s.end(),o(i)}),s.on("error",o),s.on("finish",function(){let i=new Uint8Array(Buffer.concat(this.bufferedBytes));n(i)})})},$t=(e)=>typeof ReadableStream==="function"&&e instanceof ReadableStream;async function Bt(e){let n=[],o=e.getReader(),s=!1,i=0;while(!s){let{done:l,value:p}=await o.read();if(p)n.push(p),i+=p.length;s=l}let c=new Uint8Array(i),u=0;for(let l of n)c.set(l,u),u+=l.length;return c}jt.DEFAULT_REQUEST_TIMEOUT=Mt;jt.NodeHttp2Handler=X;jt.NodeHttpHandler=B;jt.streamCollector=Ft}

// --- Bt (offset 176863066) ---
function Bt(e){let n=[],o=e.getReader(),s=!1,i=0;while(!s){let{done:l,value:p}=await o.read();if(p)n.push(p),i+=p.length;s=l}let c=new Uint8Array(i),u=0;for(let l of n)c.set(l,u),u+=l.length;return c}jt.DEFAULT_REQUEST_TIMEOUT=Mt;jt.NodeHttp2Handler=X;jt.NodeHttpHandler=B;jt.streamCollector=Ft}

// --- io (offset 176952003) ---
function io(e){let n=new Set([e]),o=new Set,s=e.match(oo);if(!s)return()=>!1;let a={major:+s[1],minor:+s[2],patch:+s[3],prerelease:s[4]};if(a.prerelease!=null)return function(f){return f===e};function u(l){return o.add(l),!1}function c(l){return n.add(l),!0}return function(f){if(n.has(f))return!0;if(o.has(f))return!1;let p=f.match(oo);if(!p)return u(f);let g={major:+p[1],minor:+p[2],patch:+p[3],prerelease:p[4]};if(g.prerelease!=null)return u(f);if(a.major!==g.major)return u(f);if(a.major===0){if(a.minor===g.minor&&a.patch<=g.patch)return c(f);return u(f)}if(a.minor<=g.minor)return c(f);return u(f)}}ao._makeCompatibilityCheck=io;ao.isCompatible=io(so.VERSION)}
