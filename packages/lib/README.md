# Shared library helpers

Small framework-independent helpers shared by multiple features. The formatting,
validation, and stores folders are reserved for real shared implementations.
Keep domain-specific helpers/stores with their feature, use Zustand store factories
rather than a server-global user store, and do not re-export third-party libraries
just to avoid declaring dependencies. Add focused exports as code is introduced.
