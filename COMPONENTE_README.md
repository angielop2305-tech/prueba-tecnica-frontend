# Componente PersonasListComponent

## Descripción
Componente Angular que gestiona un listado de personas con edades impares, permitiendo crear nuevos usuarios y consultar información.

## Características

- Formulario para crear clientes con nombre y edad
- Listado de personas con edades impares
- Filtro de búsqueda por nombre (case-insensitive)
- Visualización de edad máxima
- Selección de persona para ver detalles

## Uso

```typescript
<app-personas-list></app-personas-list>
```

## Interface Persona

```typescript
export interface Persona {
  nombre: string;
  edad: number;
}
```

## Endpoints del Backend

- `GET /usuarios` - Obtiene el listado de personas con edades impares
- `GET /usuarios/edad-maxima` - Obtiene la edad máxima
- `POST /usuarios` - Crea un nuevo usuario

## Funcionalidades

1. **Crear Cliente**: Formulario con validaciones para agregar nuevos usuarios
2. **Listado Dinámico**: Muestra solo personas con edades impares
3. **Filtrado Local**: Busca por nombre en el listado actual
4. **Edad Máxima**: Consulta al backend la edad máxima del listado
5. **Selección**: Muestra detalles al hacer clic en un nombre

## Tecnologías

- Angular 21.2
- TypeScript
- RxJS
- HttpClient
