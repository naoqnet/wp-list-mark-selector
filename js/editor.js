(function (wp) {
  const { __ } = wp.i18n;
  const { addFilter } = wp.hooks;
  const { Fragment, createElement: el } = wp.element;
  const { InspectorControls } = wp.blockEditor;
  const { PanelBody, SelectControl, Button, ButtonGroup, BaseControl } = wp.components;
  const { createHigherOrderComponent } = wp.compose;

  // リストブロックに属性を追加
  function addListAttributes(settings, name) {
    if (name !== "core/list") {
      return settings;
    }

    settings.attributes = Object.assign(settings.attributes, {
      listMarkerStyle: {
        type: "string",
        default: "default",
      },
      borderStyle: {
        type: "string",
        default: "none",
      },
    });

    return settings;
  }

  // リストブロックのエディタにコントロールを追加
  const withListControls = createHigherOrderComponent((BlockEdit) => {
    return (props) => {
      if (props.name !== "core/list") {
        return el(BlockEdit, props);
      }

      const { attributes, setAttributes } = props;
      const { listMarkerStyle, borderStyle } = attributes;

      return el(
        Fragment,
        {},
        el(BlockEdit, props),
        el(
          InspectorControls,
          {},
          el(
            PanelBody,
            {
              title: __("リストスタイル", "wp-list-mark-selector"),
              initialOpen: true,
            },
            el(
              BaseControl,
              {
                label: __("リストマーカー", "wp-list-mark-selector"),
                id: "list-marker-control",
              },
              el(
                "div",
                { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" } },
                [
                  { label: "•", value: "default", title: __("デフォルト", "wp-list-mark-selector"), color: "#000" },
                  {
                    label: "①",
                    value: "circle-number",
                    title: __("丸数字", "wp-list-mark-selector"),
                    style: {
                      background: "#4a5568",
                      color: "white",
                      borderRadius: "50%",
                      width: "24px",
                      height: "24px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px"
                    }
                  },
                  {
                    label: "🥇",
                    value: "ranking",
                    title: __("順位", "wp-list-mark-selector"),
                    style: {
                      background: "linear-gradient(135deg, #ffd700, #ffed4e)",
                      color: "#333",
                      borderRadius: "50%",
                      width: "24px",
                      height: "24px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px",
                      fontWeight: "bold"
                    }
                  },
                  {
                    label: "1",
                    value: "step",
                    title: __("ステップ", "wp-list-mark-selector"),
                    style: {
                      border: "2px solid #4b5563",
                      background: "white",
                      color: "#4b5563",
                      borderRadius: "50%",
                      width: "24px",
                      height: "24px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "14px",
                      fontWeight: "bold"
                    }
                  },
                  { label: "✓", value: "check", title: __("チェック", "wp-list-mark-selector"), color: "#10b981" },
                  { label: "☑", value: "check-active", title: __("チェック有効", "wp-list-mark-selector"), color: "#10b981" },
                  { label: "☐", value: "check-inactive", title: __("チェック無効", "wp-list-mark-selector"), color: "#9ca3af" },
                  { label: "○", value: "circle", title: __("丸", "wp-list-mark-selector"), color: "#10b981" },
                  { label: "△", value: "triangle", title: __("三角", "wp-list-mark-selector"), color: "#d97706" },
                  { label: "✗", value: "cross", title: __("バツ", "wp-list-mark-selector"), color: "#ef4444" },
                  { label: "ℹ", value: "info", title: __("情報", "wp-list-mark-selector"), color: "#3b82f6" },
                  { label: "？", value: "question", title: __("疑問", "wp-list-mark-selector"), color: "#8b5cf6" },
                  { label: "⚠", value: "warning", title: __("警告", "wp-list-mark-selector"), color: "#f59e0b" },
                  { label: "🐾", value: "paw", title: __("肉球", "wp-list-mark-selector") },
                  { label: "👍", value: "thumbs-up", title: __("サムアップ", "wp-list-mark-selector") },
                  { label: "👎", value: "thumbs-down", title: __("サムダウン", "wp-list-mark-selector") },
                  { label: "💬", value: "comment", title: __("コメント", "wp-list-mark-selector") },
                  { label: "👨", value: "male", title: __("男性", "wp-list-mark-selector") },
                  { label: "👩", value: "female", title: __("女性", "wp-list-mark-selector") },
                ].map(function (option) {
                  var buttonStyle = { fontSize: "16px", minHeight: "40px" };
                  if (option.color) {
                    buttonStyle.color = option.color;
                    buttonStyle.fontWeight = "bold";
                  }

                  var content = option.style
                    ? el("span", { style: option.style }, option.label)
                    : option.label;

                  return el(Button, {
                    key: option.value,
                    isPrimary: listMarkerStyle === option.value,
                    isSecondary: listMarkerStyle !== option.value,
                    onClick: function () {
                      setAttributes({ listMarkerStyle: option.value });
                    },
                    title: option.title,
                    style: buttonStyle,
                  }, content);
                })
              )
            ),
            el(
              BaseControl,
              {
                label: __("ボーダースタイル", "wp-list-mark-selector"),
                id: "border-style-control",
              },
              el(
                "div",
                { style: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" } },
                [
                  { label: __("なし", "wp-list-mark-selector"), value: "none", style: { border: "none" } },
                  { label: __("シンプル", "wp-list-mark-selector"), value: "simple", style: { border: "1px solid #d1d5db" } },
                  { label: __("太線", "wp-list-mark-selector"), value: "bold", style: { border: "3px solid #4b5563" } },
                  { label: __("点線", "wp-list-mark-selector"), value: "dotted", style: { border: "2px dotted #6b7280" } },
                  { label: __("破線", "wp-list-mark-selector"), value: "dashed", style: { border: "2px dashed #6b7280" } },
                  { label: __("二重線", "wp-list-mark-selector"), value: "double", style: { border: "3px double #4b5563" } },
                  { label: __("影付き", "wp-list-mark-selector"), value: "shadow", style: { border: "1px solid #e5e7eb", boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" } },
                  { label: __("角丸", "wp-list-mark-selector"), value: "rounded", style: { border: "2px solid #3b82f6", borderRadius: "12px", background: "#eff6ff" } },
                ].map(function (option) {
                  return el(Button, {
                    key: option.value,
                    isPrimary: borderStyle === option.value,
                    isSecondary: borderStyle !== option.value,
                    onClick: function () {
                      setAttributes({ borderStyle: option.value });
                    },
                    style: Object.assign({}, option.style, { minHeight: "40px", padding: "8px" }),
                  }, option.label);
                })
              )
            )
          )
        )
      );
    };
  }, "withListControls");

  // エディタ内でクラスを追加（リアルタイムプレビュー用）
  const addEditorClasses = createHigherOrderComponent((BlockListBlock) => {
    return (props) => {
      if (props.name !== "core/list") {
        return el(BlockListBlock, props);
      }

      const { attributes } = props;
      const { listMarkerStyle, borderStyle } = attributes;
      const classes = [];

      if (listMarkerStyle && listMarkerStyle !== "default") {
        classes.push(`list-marker-${listMarkerStyle}`);
      }

      if (borderStyle && borderStyle !== "none") {
        classes.push(`list-border-${borderStyle}`);
      }

      if (classes.length > 0) {
        return el(BlockListBlock, Object.assign({}, props, {
          className: [props.className, ...classes].filter(Boolean).join(" ")
        }));
      }

      return el(BlockListBlock, props);
    };
  }, "addEditorClasses");

  // 保存時にクラスを追加
  function addListClasses(extraProps, blockType, attributes) {
    if (blockType.name !== "core/list") {
      return extraProps;
    }

    const { listMarkerStyle, borderStyle } = attributes;
    const classes = [];

    if (listMarkerStyle && listMarkerStyle !== "default") {
      classes.push(`list-marker-${listMarkerStyle}`);
    }

    if (borderStyle && borderStyle !== "none") {
      classes.push(`list-border-${borderStyle}`);
    }

    if (classes.length > 0) {
      extraProps.className = [extraProps.className, ...classes]
        .filter(Boolean)
        .join(" ");
    }

    return extraProps;
  }

  addFilter(
    "blocks.registerBlockType",
    "wp-list-mark-selector/add-attributes",
    addListAttributes
  );

  addFilter(
    "editor.BlockEdit",
    "wp-list-mark-selector/with-controls",
    withListControls
  );

  addFilter(
    "editor.BlockListBlock",
    "wp-list-mark-selector/add-editor-classes",
    addEditorClasses
  );

  addFilter(
    "blocks.getSaveContent.extraProps",
    "wp-list-mark-selector/add-classes",
    addListClasses
  );
})(window.wp);
