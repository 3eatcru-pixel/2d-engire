export type EntityId = number;
export type ComponentType<T> = string & { readonly __component?: T };

export const createComponentType = <T>(name: string): ComponentType<T> => {
  if (!name.trim()) {
    throw new Error("Component type name cannot be empty.");
  }

  return name as ComponentType<T>;
};
