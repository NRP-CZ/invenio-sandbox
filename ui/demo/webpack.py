from invenio_assets.webpack import WebpackThemeBundle

theme = WebpackThemeBundle(
    __name__,
    ".",
    default="semantic-ui",
    themes={
        "semantic-ui": dict(
            entry={
                "demo_search": "./js/demo/search/index.js",
                "demo_deposit_form": "./js/demo/forms/index.js",
            },
            dependencies={"react-colorful": "^5.6.1"},
            devDependencies={},
            aliases={
                "@js/demo": "./js/demo"
            },
        )
    },
)
